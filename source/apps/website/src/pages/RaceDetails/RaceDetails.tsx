// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import Alert from '@cloudscape-design/components/alert';
import Box from '@cloudscape-design/components/box';
import Button from '@cloudscape-design/components/button';
import ContentLayout from '@cloudscape-design/components/content-layout';
import Grid from '@cloudscape-design/components/grid';
import Header from '@cloudscape-design/components/header';
import Modal from '@cloudscape-design/components/modal';
import SpaceBetween from '@cloudscape-design/components/space-between';
import Spinner from '@cloudscape-design/components/spinner';
import Tabs from '@cloudscape-design/components/tabs';
import { UserGroups } from '@deepracer-indy/typescript-client';
import { skipToken } from '@reduxjs/toolkit/query/react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';

import RaceOverview from '#components/RaceOverview';
import { PageId } from '#constants/pages.js';
import { useAppDispatch } from '#hooks/useAppDispatch.js';
import { useAppNavigate } from '#hooks/useAppNavigate';
import {
  useDeleteLeaderboardMutation,
  useGetLeaderboardQuery,
  useGetLiveRaceStateQuery,
} from '#services/deepRacer/leaderboardsApi.js';
import { useGetRankingQuery, useListRankingsQuery } from '#services/deepRacer/rankingsApi.js';
import { useListSubmissionsQuery } from '#services/deepRacer/submissionsApi.js';
import { displaySuccessNotification } from '#store/notifications/notificationsSlice.js';
import { checkUserGroupMembership } from '#utils/authUtils.js';
import { getPath } from '#utils/pageUtils.js';

import RaceLeaderboardTable from './components/RaceLeaderboardTable';
import SubmissionsTable from './components/SubmissionsTable';
import UserRaceStats from './components/UserRaceStats';
import { isDeleteDisabled, isEditDisabled, isEnterRaceDisabled } from './raceDetailsHelpers';

const RaceDetails = () => {
  const { t } = useTranslation('raceDetails');
  const { leaderboardId = '' } = useParams();
  const navigate = useAppNavigate();
  const dispatch = useAppDispatch();
  const {
    data: rankings = [],
    refetch: refetchRankings,
    isFetching: isRankingsFetching,
  } = useListRankingsQuery(leaderboardId ? { leaderboardId } : skipToken, { refetchOnMountOrArgChange: true });
  const { data: personalRanking } = useGetRankingQuery(leaderboardId ? { leaderboardId } : skipToken, {
    refetchOnMountOrArgChange: true,
  });
  const {
    data: submissions = [],
    refetch: refetchSubmissions,
    isFetching: isSubmissionsFetching,
  } = useListSubmissionsQuery(leaderboardId ? { leaderboardId } : skipToken, { refetchOnMountOrArgChange: true });
  const [deleteLeaderboard] = useDeleteLeaderboardMutation();
  const {
    data: leaderboard,
    isLoading: isLeaderboardLoading,
    isUninitialized: isGetLeaderboardUninitialized,
  } = useGetLeaderboardQuery(leaderboardId ? { leaderboardId } : skipToken);
  const { data: liveRaceState, isLoading: isLiveRaceStateLoading } = useGetLiveRaceStateQuery(
    { leaderboardId },
    { skip: !leaderboard?.isLive, pollingInterval: 5000 },
  );
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [editActiveRaceModalVisible, setEditActiveRaceModalVisible] = useState(false);
  const [canManageRaces, setCanManageRaces] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const checkPermissions = async () => {
      const [canManage, admin] = await Promise.all([
        checkUserGroupMembership([UserGroups.RACE_FACILITATORS, UserGroups.ADMIN]),
        checkUserGroupMembership([UserGroups.ADMIN]),
      ]);
      setCanManageRaces(canManage);
      setIsAdmin(admin);
    };

    void checkPermissions();
  }, []);

  const isActiveRace =
    leaderboard && !leaderboard.isLive && new Date() >= leaderboard.openTime && new Date() < leaderboard.closeTime;

  const handleEditClick = () => {
    if (isActiveRace && isAdmin) {
      setEditActiveRaceModalVisible(true);
    } else {
      navigate(getPath(PageId.EDIT_RACE, { leaderboardId }));
    }
  };

  if (isGetLeaderboardUninitialized || isLeaderboardLoading) {
    return <Spinner />;
  }

  if (!leaderboard) {
    return (
      <Box textAlign="center" variant="pre">
        {t('raceDoesNotExist')}
      </Box>
    );
  }

  return (
    <ContentLayout
      header={
        <Header
          variant="h1"
          actions={
            <SpaceBetween size="xs" direction="horizontal">
              {canManageRaces && (
                <>
                  <Button
                    variant="normal"
                    disabled={isDeleteDisabled(leaderboard, isAdmin)}
                    onClick={() => setDeleteModalVisible(true)}
                    data-testid="btn-delete-race"
                  >
                    {t('deleteRace')}
                  </Button>
                  <Button
                    variant="normal"
                    disabled={isEditDisabled(leaderboard, isAdmin)}
                    onClick={handleEditClick}
                    data-testid="btn-edit-race"
                  >
                    {t('editRace')}
                  </Button>
                </>
              )}
              <Button
                variant="primary"
                disabled={
                  isLiveRaceStateLoading || isEnterRaceDisabled(leaderboard, liveRaceState?.race?.submissionPeriodOpen)
                }
                disabledReason={
                  leaderboard.isLive && leaderboard.liveEventStatus === 'COMPLETED'
                    ? t('raceCompleted')
                    : leaderboard.isLive &&
                        leaderboard.liveEventStatus !== 'COMPLETED' &&
                        !isLiveRaceStateLoading &&
                        liveRaceState?.race?.submissionPeriodOpen === false
                      ? t('submissionsClosed')
                      : undefined
                }
                onClick={() => navigate(getPath(PageId.ENTER_RACE, { leaderboardId }))}
              >
                {t('enterRace')}
              </Button>
              {leaderboard.isLive && (
                <Button variant="normal" onClick={() => navigate(getPath(PageId.LIVE_RACE, { leaderboardId }))}>
                  {t('watchLive')}
                </Button>
              )}
            </SpaceBetween>
          }
        >
          {leaderboard.name}
        </Header>
      }
    >
      <SpaceBetween direction="vertical" size="l">
        <RaceOverview leaderboard={leaderboard} />
        <Grid gridDefinition={[{ colspan: { xs: 3, default: 12 } }, { colspan: { xs: 9, default: 12 } }]}>
          <UserRaceStats submissions={submissions} personalRanking={personalRanking} />
          <Tabs
            tabs={[
              {
                label: t('tabs.raceLeaderboard'),
                content: (
                  <RaceLeaderboardTable
                    rankings={rankings}
                    leaderboard={leaderboard}
                    submissionPeriodOpen={liveRaceState?.race?.submissionPeriodOpen}
                    onRefresh={refetchRankings}
                    isRefreshing={isRankingsFetching}
                  />
                ),
                id: 'leaderboard',
              },
              {
                label: `${t('tabs.yourSubmissions')} (${submissions?.length ?? 0})`,
                content: (
                  <SubmissionsTable
                    submissions={submissions}
                    leaderboard={leaderboard}
                    submissionPeriodOpen={liveRaceState?.race?.submissionPeriodOpen}
                    onRefresh={refetchSubmissions}
                    isRefreshing={isSubmissionsFetching}
                  />
                ),
                id: 'yourSubmissions',
              },
            ]}
          />
        </Grid>
      </SpaceBetween>

      {/* Delete confirmation modal */}
      <Modal
        onDismiss={() => setDeleteModalVisible(false)}
        visible={deleteModalVisible}
        footer={
          <Box float="right">
            <SpaceBetween direction="horizontal" size="xs">
              <Button
                onClick={() => {
                  setDeleteModalVisible(false);
                }}
                variant="normal"
              >
                {t('submissionsTable.collectionPreferences.cancelLabel')}
              </Button>
              <Button
                variant="primary"
                onClick={async () => {
                  await deleteLeaderboard({ leaderboardId: leaderboardId })
                    .unwrap()
                    .then(() => {
                      dispatch(
                        displaySuccessNotification({
                          content: t('deleteRaceSuccessful'),
                          persistForPageChanges: 1,
                        }),
                        navigate(getPath(PageId.MANAGE_RACES)),
                      );
                    });
                }}
              >
                {t('deleteRace')}
              </Button>
            </SpaceBetween>
          </Box>
        }
        header={t('deleteRace')}
      >
        {isActiveRace ? <Alert type="warning">{t('deleteActiveRaceConfirm')}</Alert> : t('deleteRaceConfirm')}
      </Modal>

      {/* Edit active race confirmation modal */}
      <Modal
        onDismiss={() => setEditActiveRaceModalVisible(false)}
        visible={editActiveRaceModalVisible}
        footer={
          <Box float="right">
            <SpaceBetween direction="horizontal" size="xs">
              <Button onClick={() => setEditActiveRaceModalVisible(false)} variant="normal">
                {t('submissionsTable.collectionPreferences.cancelLabel')}
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  setEditActiveRaceModalVisible(false);
                  navigate(getPath(PageId.EDIT_RACE, { leaderboardId }));
                }}
              >
                {t('editRace')}
              </Button>
            </SpaceBetween>
          </Box>
        }
        header={t('editRace')}
      >
        <Alert type="warning">{t('editActiveRaceConfirm')}</Alert>
      </Modal>
    </ContentLayout>
  );
};

export default RaceDetails;
