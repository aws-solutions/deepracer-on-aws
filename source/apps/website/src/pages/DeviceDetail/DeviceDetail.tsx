// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import Box from '@cloudscape-design/components/box';
import Button from '@cloudscape-design/components/button';
import ColumnLayout from '@cloudscape-design/components/column-layout';
import Container from '@cloudscape-design/components/container';
import ContentLayout from '@cloudscape-design/components/content-layout';
import Header from '@cloudscape-design/components/header';
import KeyValuePairs from '@cloudscape-design/components/key-value-pairs';
import SpaceBetween from '@cloudscape-design/components/space-between';
import Spinner from '@cloudscape-design/components/spinner';
import StatusIndicator from '@cloudscape-design/components/status-indicator';
import { CarType, Device, DeviceColor, DeviceStatus, DeviceType, UserGroups } from '@deepracer-indy/typescript-client';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';

import { PageId } from '#constants/pages';
import { useAppDispatch } from '#hooks/useAppDispatch';
import { useAppNavigate } from '#hooks/useAppNavigate';
import { useDeviceMqtt, type DeviceMqttEvent } from '#hooks/useDeviceMqtt.js';
import StartCarLogFetchModal, {
  type StartCarLogFetchFilters,
} from '#pages/DeviceList/components/StartCarLogFetchModal.js';
import { useStartCarLogFetchMutation } from '#services/deepRacer/carLogsApi.js';
import {
  useChangeDeviceColorMutation,
  useDeleteDeviceMutation,
  useListDevicesQuery,
  useRestartDeviceMutation,
  useStopDeviceMutation,
  useUpdateDeviceMutation,
} from '#services/deepRacer/devicesApi';
import { useListFleetsQuery } from '#services/deepRacer/fleetsApi';
import {
  displayErrorNotification,
  displayInfoNotification,
  displaySuccessNotification,
  displayWarningNotification,
} from '#store/notifications/notificationsSlice.js';
import { checkUserGroupMembership } from '#utils/authUtils.js';
import { getPath } from '#utils/pageUtils.js';

import ChangeCarTypeModal from './components/ChangeCarTypeModal';
import ChangeColorModal from './components/ChangeColorModal';
import ChangeFleetModal from './components/ChangeFleetModal';
import DeleteDeviceModal from './components/DeleteDeviceModal';
import StopDeviceModal from './components/StopDeviceModal';

// A device that is still coming online (PENDING) shows the blue 'in-progress' indicator; a
// missing/unknown status falls back to 'error' (defensive default).
const STATUS_TYPE_MAP: Partial<Record<DeviceStatus, 'success' | 'error' | 'in-progress'>> = {
  [DeviceStatus.ONLINE]: 'success',
  [DeviceStatus.OFFLINE]: 'error',
  [DeviceStatus.PENDING]: 'in-progress',
};

const DeviceDetail = () => {
  const { t } = useTranslation('devices');
  const navigate = useAppNavigate();
  const { instanceId } = useParams<{ instanceId: string }>();
  const dispatch = useAppDispatch();

  const [isAdmin, setIsAdmin] = useState(false);
  const [isAdminOrFacilitator, setIsAdminOrFacilitator] = useState(false);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showStopModal, setShowStopModal] = useState(false);
  const [showColorModal, setShowColorModal] = useState(false);
  const [showFleetModal, setShowFleetModal] = useState(false);
  const [showCarTypeModal, setShowCarTypeModal] = useState(false);
  const [showFetchCarLogsModal, setShowFetchCarLogsModal] = useState(false);

  const { data: devices, isLoading, refetch } = useListDevicesQuery({});
  const device: Device | undefined = useMemo(
    () => devices?.find((d) => d.instanceId === instanceId),
    [devices, instanceId],
  );

  const [restartDevice, { isLoading: isRestarting }] = useRestartDeviceMutation();
  const [stopDevice, { isLoading: isStopping }] = useStopDeviceMutation();
  const [changeDeviceColor, { isLoading: isChangingColor }] = useChangeDeviceColorMutation();
  const [deleteDevice, { isLoading: isDeleting }] = useDeleteDeviceMutation();
  const [startCarLogFetch, { isLoading: isStartingCarLogFetch }] = useStartCarLogFetchMutation();
  const [updateDevice, { isLoading: isChangingFleet }] = useUpdateDeviceMutation();
  const [updateDeviceCarType, { isLoading: isChangingCarType }] = useUpdateDeviceMutation();

  const { data: fleets = [] } = useListFleetsQuery({}, { skip: !isAdminOrFacilitator });

  useEffect(() => {
    const loadPermissions = async () => {
      const [admin, adminOrFacilitator] = await Promise.all([
        checkUserGroupMembership([UserGroups.ADMIN]),
        checkUserGroupMembership([UserGroups.ADMIN, UserGroups.RACE_FACILITATORS]),
      ]);
      setIsAdmin(admin);
      setIsAdminOrFacilitator(adminOrFacilitator);
    };

    loadPermissions().catch((err: unknown) => {
      console.error('Failed to load permissions', err);
    });
  }, []);

  const handleRestart = useCallback(async () => {
    if (!instanceId || !device) return;
    try {
      await restartDevice({ instanceId }).unwrap();
      dispatch(displayInfoNotification({ content: t('detail.restartDispatched', { name: device.name }) }));
    } catch {
      dispatch(displayErrorNotification({ content: t('detail.restartError') }));
    }
  }, [instanceId, device, restartDevice, dispatch, t]);

  const handleStop = useCallback(async () => {
    if (!instanceId || !device) return;
    try {
      await stopDevice({ instanceId }).unwrap();
      dispatch(displayInfoNotification({ content: t('detail.stopDispatched', { name: device.name }) }));
    } catch {
      dispatch(displayErrorNotification({ content: t('detail.stopError') }));
    } finally {
      setShowStopModal(false);
    }
  }, [instanceId, device, stopDevice, dispatch, t]);

  const handleChangeColor = useCallback(
    async (color: DeviceColor) => {
      if (!instanceId || !device) return;
      try {
        await changeDeviceColor({ instanceId, color }).unwrap();
        dispatch(displayInfoNotification({ content: t('detail.colorDispatched', { name: device.name }) }));
      } catch {
        dispatch(displayErrorNotification({ content: t('detail.colorError') }));
      } finally {
        setShowColorModal(false);
      }
    },
    [instanceId, device, changeDeviceColor, dispatch, t],
  );

  const handleDelete = useCallback(async () => {
    if (!instanceId || !device) return;
    try {
      await deleteDevice({ instanceId }).unwrap();
      dispatch(displaySuccessNotification({ content: t('detail.deleteSuccess', { name: device.name }) }));
      navigate(getPath(PageId.DEVICES));
    } catch {
      dispatch(displayErrorNotification({ content: t('detail.deleteError') }));
    } finally {
      setShowDeleteModal(false);
    }
  }, [instanceId, device, deleteDevice, dispatch, t, navigate]);

  const handleChangeFleet = useCallback(
    async (fleetId?: string) => {
      if (!instanceId || !device) return;
      try {
        await updateDevice({ instanceId, fleetId }).unwrap();
        dispatch(displaySuccessNotification({ content: t('detail.fleetChangeSuccess', { name: device.name }) }));
      } catch {
        dispatch(displayErrorNotification({ content: t('detail.fleetChangeError') }));
      } finally {
        setShowFleetModal(false);
      }
    },
    [instanceId, device, updateDevice, dispatch, t],
  );

  const handleChangeCarType = useCallback(
    async (carType: CarType) => {
      if (!instanceId || !device) return;
      try {
        await updateDeviceCarType({ instanceId, carType }).unwrap();
        dispatch(displaySuccessNotification({ content: t('detail.carTypeChangeSuccess', { name: device.name }) }));
      } catch {
        dispatch(displayErrorNotification({ content: t('detail.carTypeChangeError') }));
      } finally {
        setShowCarTypeModal(false);
      }
    },
    [instanceId, device, updateDeviceCarType, dispatch, t],
  );

  const handleDeviceEvent = useCallback(
    (event: DeviceMqttEvent) => {
      if (event.eventType === 'DEVICE_COMMAND_RESULT') {
        const { commandStatus } = event;
        if (commandStatus === 'Success') {
          dispatch(
            displaySuccessNotification({ content: t('detail.commandResultSuccess', { status: commandStatus }) }),
          );
        } else if (commandStatus === 'Failed') {
          dispatch(displayErrorNotification({ content: t('detail.commandResultStatus', { status: commandStatus }) }));
        } else {
          dispatch(displayInfoNotification({ content: t('detail.commandResultStatus', { status: commandStatus }) }));
        }
      }
      refetch().catch(() => {
        /** no-op: background refresh, errors surface via the query hook */
      });
    },
    [dispatch, refetch, t],
  );

  useDeviceMqtt(instanceId ?? '', { onEvent: handleDeviceEvent });

  const getStopDisabledReason = (): string | undefined => {
    if (!device) return undefined;
    if (device.deviceType !== DeviceType.CAR) return t('detail.stopCarsOnlyTooltip');
    if (device.status !== DeviceStatus.ONLINE) return t('detail.stopOfflineTooltip');
    return undefined;
  };

  const getFetchCarLogsDisabledReason = (): string | undefined => {
    if (!device) return undefined;
    if (device.deviceType !== DeviceType.CAR) return t('detail.fetchCarLogsCarsOnlyTooltip');
    if (device.loggingCapable === false) return t('detail.fetchCarLogsUnsupportedTooltip');
    return undefined;
  };

  if (isLoading) {
    return (
      <ContentLayout header={<Header variant="h1">{t('detail.loadingText')}</Header>}>
        <Spinner />
      </ContentLayout>
    );
  }

  if (!device) {
    return (
      <ContentLayout header={<Header variant="h1">{t('list.header')}</Header>}>
        <Box>{t('detail.notFound')}</Box>
      </ContentLayout>
    );
  }

  const stopDisabledReason = getStopDisabledReason();
  const fetchCarLogsDisabledReason = getFetchCarLogsDisabledReason();
  const loggingCapableText =
    device.deviceType !== DeviceType.CAR
      ? '—'
      : device.loggingCapable === true
        ? t('loggingCapable.true')
        : device.loggingCapable === false
          ? t('loggingCapable.false')
          : t('loggingCapable.unknown');

  const fleetName = device.fleetId
    ? (fleets.find((fleet) => fleet.fleetId === device.fleetId)?.name ?? device.fleetId)
    : t('unassignedFleet');

  const headerActions = (
    <SpaceBetween direction="horizontal" size="xs">
      {isAdminOrFacilitator && (
        <Button onClick={() => handleRestart()} loading={isRestarting}>
          {t('detail.restartButton')}
        </Button>
      )}
      {isAdminOrFacilitator && (
        <Button
          onClick={() => setShowFetchCarLogsModal(true)}
          disabled={!!fetchCarLogsDisabledReason}
          disabledReason={fetchCarLogsDisabledReason}
        >
          {t('detail.fetchCarLogsButton')}
        </Button>
      )}
      {isAdminOrFacilitator && (
        <Button
          onClick={() => setShowStopModal(true)}
          disabled={!!stopDisabledReason}
          disabledReason={stopDisabledReason}
        >
          {t('detail.stopButton')}
        </Button>
      )}
      {isAdminOrFacilitator && <Button onClick={() => setShowColorModal(true)}>{t('detail.colorButton')}</Button>}
      {isAdmin && <Button onClick={() => setShowFleetModal(true)}>{t('detail.changeFleetButton')}</Button>}
      {isAdmin && device.deviceType === DeviceType.CAR && (
        <Button onClick={() => setShowCarTypeModal(true)}>{t('detail.changeCarTypeButton')}</Button>
      )}
      {isAdmin && <Button onClick={() => setShowDeleteModal(true)}>{t('detail.deleteButton')}</Button>}
    </SpaceBetween>
  );

  return (
    <>
      <ContentLayout
        header={
          <Header
            variant="h1"
            actions={headerActions}
            description={
              <StatusIndicator type={STATUS_TYPE_MAP[device.status] ?? 'error'}>
                {t(`status.${device.status}`)}
              </StatusIndicator>
            }
          >
            {device.name}
          </Header>
        }
      >
        <SpaceBetween size="l">
          <Container header={<Header variant="h2">{t('detail.detailsHeader')}</Header>}>
            <ColumnLayout columns={3} variant="text-grid">
              <KeyValuePairs
                items={[
                  { label: t('list.columnHeaders.deviceType'), value: t(`deviceType.${device.deviceType}`) },
                  ...(device.deviceType === DeviceType.CAR
                    ? [
                        {
                          label: t('detail.carTypeLabel'),
                          value: device.carType ? t(`carType.${device.carType}`) : t('detail.carTypeNotSet'),
                        },
                        {
                          label: t('detail.loggingCapableLabel'),
                          value: loggingCapableText,
                        },
                      ]
                    : []),
                  { label: t('list.columnHeaders.status'), value: t(`status.${device.status}`) },
                  { label: t('list.columnHeaders.fleetId'), value: fleetName },
                  { label: t('list.columnHeaders.ipAddress'), value: device.ipAddress ?? '—' },
                ]}
              />
            </ColumnLayout>
          </Container>
        </SpaceBetween>
      </ContentLayout>

      {showDeleteModal && (
        <DeleteDeviceModal
          device={device}
          isDeleting={isDeleting}
          isVisible
          onDelete={handleDelete}
          onDismiss={() => setShowDeleteModal(false)}
        />
      )}

      {showStopModal && (
        <StopDeviceModal
          device={device}
          isStopping={isStopping}
          isVisible
          onStop={handleStop}
          onDismiss={() => setShowStopModal(false)}
        />
      )}

      {showColorModal && (
        <ChangeColorModal
          isChanging={isChangingColor}
          isVisible
          onChangeColor={handleChangeColor}
          onDismiss={() => setShowColorModal(false)}
        />
      )}

      {showFleetModal && (
        <ChangeFleetModal
          fleets={fleets}
          currentFleetId={device.fleetId}
          isChanging={isChangingFleet}
          isVisible
          onChangeFleet={handleChangeFleet}
          onDismiss={() => setShowFleetModal(false)}
        />
      )}

      {showCarTypeModal && (
        <ChangeCarTypeModal
          currentCarType={device.carType}
          isChanging={isChangingCarType}
          isVisible
          onChangeCarType={handleChangeCarType}
          onDismiss={() => setShowCarTypeModal(false)}
        />
      )}
      {showFetchCarLogsModal && (
        <StartCarLogFetchModal
          deviceNames={[device.name]}
          isSubmitting={isStartingCarLogFetch}
          isVisible
          onDismiss={() => setShowFetchCarLogsModal(false)}
          onSubmit={async (filters: StartCarLogFetchFilters) => {
            try {
              await startCarLogFetch({
                instanceId: device.instanceId,
                ...(filters.racerName ? { racerName: filters.racerName } : {}),
                ...(filters.modelId ? { modelId: filters.modelId } : {}),
                ...(filters.laterThan ? { laterThan: filters.laterThan } : {}),
              }).unwrap();
              dispatch(displaySuccessNotification({ content: t('carLogs.notifications.fetchSuccess', { count: 1 }) }));
              setShowFetchCarLogsModal(false);
            } catch {
              dispatch(displayWarningNotification({ content: t('carLogs.notifications.fetchError') }));
            }
          }}
        />
      )}
    </>
  );
};

export default DeviceDetail;
