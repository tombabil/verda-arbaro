// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Zusatzmodul: Parameter des Tageswetter-Generators aus DWD-Tageswerten (CC BY 4.0, siehe HERKUNFT.md).
// Einbinden genügt als Schalter:  import '…/simulation/ereignisse/zusatz/tageswetter-dwd/index.js';

import DATEN from './parameter.json' with { type: 'json' };
import GEN from './generationen.json' with { type: 'json' };
import { meldeTageswetterAn } from '../../tageswetter.js';
import { meldeGenerationenAn } from '../../kaeferTageswetter.js';

meldeTageswetterAn(DATEN);
meldeGenerationenAn(GEN.generationen);

export const TAGESWETTER_DWD = DATEN;
