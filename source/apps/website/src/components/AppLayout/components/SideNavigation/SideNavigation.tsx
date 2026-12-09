// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import CloudscapeSideNavigation, { SideNavigationProps } from '@cloudscape-design/components/side-navigation';
import { UserGroups } from '@deepracer-indy/typescript-client';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';

import { PageId } from '#constants/pages.js';
import { useAppNavigate } from '#hooks/useAppNavigate';
import { getUserGroups } from '#utils/authUtils.js';
import { getPageBasePath, getPath } from '#utils/pageUtils.js';

import {
  getAdminNavigationItems,
  getDeviceManagementNavigationItems,
  getModelManagementNavigationItems,
  getRaceManagementNavigationItems,
} from './itemsUtils.js';
import { useVersionCheck } from '../../../../hooks/useVersionCheck.js';
import VersionAlert from '../VersionAlert/VersionAlert.js';

const SideNavigation = () => {
  const { pathname } = useLocation();
  const navigate = useAppNavigate();
  const { t } = useTranslation(['common', 'navigation']);

  const [userGroups, setUserGroups] = useState<UserGroups[]>([]);

  useEffect(() => {
    const getUserGroupsFn = async () => {
      const groups = await getUserGroups();
      setUserGroups(groups);
    };

    void getUserGroupsFn();
  }, []);

  const isAdmin = userGroups.includes(UserGroups.ADMIN);
  const isFacilitator = userGroups.includes(UserGroups.RACE_FACILITATORS);
  const isRacer = userGroups.includes(UserGroups.RACERS);
  const canViewModels = isAdmin || isFacilitator || isRacer;

  // Get started and Your models are only relevant to roles that can train/manage models —
  // Commentators and Registration Managers have no model-training relationship.
  const baseNavigationItems: SideNavigationProps.Item[] = canViewModels
    ? [
        {
          type: 'section',
          text: t('sections.learningAndModels', { ns: 'navigation' }),
          items: [
            {
              type: 'link',
              text: t(`breadcrumbs.${PageId.GET_STARTED}`, { ns: 'navigation' }),
              href: getPath(PageId.GET_STARTED),
            },
            {
              type: 'link',
              text: t(`breadcrumbs.${PageId.MODELS}`, { ns: 'navigation' }),
              href: getPath(PageId.MODELS),
            },
          ],
        },
      ]
    : [];

  const { data: versionData } = useVersionCheck({ enabled: isAdmin });

  return (
    <div>
      <CloudscapeSideNavigation
        activeHref={getPageBasePath(pathname)}
        header={{ href: getPath(PageId.HOME), text: t('serviceName', { ns: 'common' }) }}
        onFollow={(e) => {
          e.preventDefault();
          navigate(e.detail.href);
        }}
        items={[
          ...baseNavigationItems,
          ...getRaceManagementNavigationItems(userGroups, t),
          ...getDeviceManagementNavigationItems(userGroups, t),
          ...getModelManagementNavigationItems(userGroups, t),
          ...getAdminNavigationItems(userGroups, t),
        ]}
      />
      {isAdmin && (
        <VersionAlert latestVersion={versionData?.latestVersion} isNewestVersion={versionData?.isNewestVersion} />
      )}
    </div>
  );
};

export default SideNavigation;
