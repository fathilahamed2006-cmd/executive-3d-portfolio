import type { OfficeView } from '../../types';
import type { CameraView } from '../shared/CameraRig';

/** Every camera destination in the office, defined in one place. */
export const VIEWS: Record<OfficeView, CameraView> = {
  overview: { pos: [0, 2.1, 6.6], look: [0, 1.35, -2] },
  about: { pos: [-0.2, 1.5, 1.5], look: [-0.5, 0.95, -1.0], offsetRatio: 0.3 },
  projects: { pos: [0.05, 1.42, 0.75], look: [0, 1.3, -1.55], offsetRatio: 0.3 },
  skills: { pos: [-2.5, 1.75, 0.7], look: [-4.6, 1.45, -2.75], offsetRatio: 0.3 },
  achievements: { pos: [2.9, 1.5, 0.8], look: [4.6, 1.0, -2.6], offsetRatio: 0.3 },
  contact: { pos: [0.95, 1.45, 0.05], look: [1.12, 0.8, -1.0], offsetRatio: 0.3 },
  social: { pos: [3.0, 2.2, 0.5], look: [4.6, 2.3, -2.95], offsetRatio: 0.3 },
};

export const OFFICE_START: CameraView = { pos: [0, 3.4, 11], look: [0, 1.4, -2] };
