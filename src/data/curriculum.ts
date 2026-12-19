import type { LabId, ModuleDefinition, ModuleId } from '../types';
import { algoritmaModul1 } from './algoritma/modul1';
import { algoritmaModul2 } from './algoritma/modul2';
import { algoritmaModul3 } from './algoritma/modul3';
import { algoritmaModul4 } from './algoritma/modul4';
import { algoritmaModul5 } from './algoritma/modul5';
import { algoritmaModul6 } from './algoritma/modul6';
import { strukturDataModul1 } from './struktur-data/modul1';
import { strukturDataModul2 } from './struktur-data/modul2';
import { strukturDataModul3 } from './struktur-data/modul3';
import { strukturDataModul4 } from './struktur-data/modul4';
import { strukturDataModul5 } from './struktur-data/modul5';
import { strukturDataModul6 } from './struktur-data/modul6';

export const STRUKTUR_DATA_MODULES: ModuleDefinition[] = [
  strukturDataModul1,
  strukturDataModul2,
  strukturDataModul3,
  strukturDataModul4,
  strukturDataModul5,
  strukturDataModul6,
];

export const ALGORITMA_MODULES: ModuleDefinition[] = [
  algoritmaModul1,
  algoritmaModul2,
  algoritmaModul3,
  algoritmaModul4,
  algoritmaModul5,
  algoritmaModul6,
];

export const CURRICULUM_MODULES: ModuleDefinition[] = STRUKTUR_DATA_MODULES;

export function getModulesByLab(labId: LabId): ModuleDefinition[] {
  return labId === 'algoritma' ? ALGORITMA_MODULES : STRUKTUR_DATA_MODULES;
}

export function getModuleById(labId: LabId, id: ModuleId): ModuleDefinition {
  const list = getModulesByLab(labId);
  return list.find((m) => m.id === id) || list[0];
}
