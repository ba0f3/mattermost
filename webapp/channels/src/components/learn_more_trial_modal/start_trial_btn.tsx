// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import type {JSX} from 'react';

import type {ButtonAppearance, ButtonEmphasis} from '@mattermost/compass-ui/components/button';

export type StartTrialBtnProps = {
    onClick?: () => void;
    disabled?: boolean;
    className?: string;
    renderAsButton?: boolean;
    emphasis?: ButtonEmphasis;
    appearance?: ButtonAppearance;
};

// Start-trial CTAs are intentionally disabled in this build.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const StartTrialBtn = (_props: StartTrialBtnProps): JSX.Element | null => null;

export default StartTrialBtn;
