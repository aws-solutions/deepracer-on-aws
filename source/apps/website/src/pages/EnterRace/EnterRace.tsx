// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import Box from '@cloudscape-design/components/box';
import Button from '@cloudscape-design/components/button';
import Container from '@cloudscape-design/components/container';
import ContentLayout from '@cloudscape-design/components/content-layout';
import FormField from '@cloudscape-design/components/form-field';
import Header from '@cloudscape-design/components/header';
import Select, { SelectProps } from '@cloudscape-design/components/select';
import SpaceBetween from '@cloudscape-design/components/space-between';
import Spinner from '@cloudscape-design/components/spinner';
import {
  CheckpointSelection as CheckpointSelectionValue,
  ModelSource,
  ModelStatus,
} from '@deepracer-indy/typescript-client';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';

import CheckpointSelection from '#components/CheckpointSelection';
import RaceOverview from '#components/RaceOverview';
import { PageId } from '#constants/pages.js';
import { useAppNavigate } from '#hooks/useAppNavigate';
import { useGetLeaderboardQuery, useListLiveQueueItemsQuery } from '#services/deepRacer/leaderboardsApi.js';
import { useGetModelQuery, useListModelsQuery } from '#services/deepRacer/modelsApi.js';
import { useCreateSubmissionMutation } from '#services/deepRacer/submissionsApi.js';
import { getPath } from '#utils/pageUtils.js';

const EnterRace = () => {
  const { leaderboardId = '' } = useParams();
  const navigate = useAppNavigate();
  const { t } = useTranslation('enterRace');
  const [selectedModel, setSelectedModel] = useState<null | SelectProps.Option>(null);
  const [checkpoint, setCheckpoint] = useState<CheckpointSelectionValue>(CheckpointSelectionValue.BEST);

  const {
    data: leaderboard,
    isLoading: isLeaderboardLoading,
    isUninitialized: isGetLeaderboardUninitialized,
  } = useGetLeaderboardQuery({ leaderboardId });
  const { data: models = [], isLoading: isListModelsLoading } = useListModelsQuery();
  const { data: queueData } = useListLiveQueueItemsQuery({ leaderboardId });
  const [createSubmission, { isLoading: isCreateSubmissionLoading }] = useCreateSubmissionMutation();
  // The model list does not carry checkpoints, so the selected model is read for them.
  const { data: selectedModelDetails } = useGetModelQuery(
    { modelId: selectedModel?.value ?? '' },
    { skip: !selectedModel?.value },
  );

  const submittedModelIds = new Set(queueData?.items?.map((i) => i.modelId));
  const eligibleModels = models.filter(
    (item) =>
      item.status === ModelStatus.READY &&
      item.modelSource !== ModelSource.IMPORTED_PHYSICAL &&
      !submittedModelIds.has(item.modelId),
  );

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
    <ContentLayout header={<Header variant="h1">{t('enterRace')}</Header>}>
      <SpaceBetween direction="vertical" size="l">
        <RaceOverview leaderboard={leaderboard} />
        <Container header={<Header variant="h2">{t('chooseModel')}</Header>}>
          <FormField description={t('description')} label={t('selection')}>
            <Select
              empty={
                <>
                  {t('noEligibleModels')}{' '}
                  <Button onClick={() => navigate(getPath(PageId.CREATE_MODEL))}>{t('createModel')}</Button>
                </>
              }
              loadingText={t('retrievingModels')}
              onChange={({ detail }) => {
                setSelectedModel(detail.selectedOption);
                // Each model has its own checkpoints, so the choice starts again from Best.
                setCheckpoint(CheckpointSelectionValue.BEST);
              }}
              options={eligibleModels.map((model) => ({
                label: model.name,
                value: model.modelId,
                description: model.description,
              }))}
              placeholder={t('chooseAModel')}
              statusType={isListModelsLoading ? 'loading' : 'finished'}
              selectedOption={selectedModel}
            />
          </FormField>
        </Container>
        {selectedModel && (
          <Container>
            <CheckpointSelection
              checkpoints={selectedModelDetails?.checkpoints}
              value={checkpoint}
              onChange={setCheckpoint}
            />
          </Container>
        )}
        <Box float="right">
          <SpaceBetween direction="horizontal" size="xs">
            <Button variant="link" onClick={() => navigate(getPath(PageId.RACE_DETAILS, { leaderboardId }))}>
              {t('cancel')}
            </Button>
            <Button
              variant="primary"
              loading={isCreateSubmissionLoading}
              onClick={async () => {
                const result = await createSubmission({
                  leaderboardId,
                  modelId: selectedModel?.value || '',
                  checkpoint,
                });
                if (!('error' in result)) {
                  navigate(getPath(PageId.RACE_DETAILS, { leaderboardId }));
                }
              }}
              disabled={!selectedModel}
              disabledReason={t('noSelectedModels')}
            >
              {t('enterRace')}
            </Button>
          </SpaceBetween>
        </Box>
      </SpaceBetween>
    </ContentLayout>
  );
};

export default EnterRace;
