import React from 'react';
import {registerRoot} from 'remotion';
import {MotionBookScene, type MotionPreset} from '@krillinai/motionbook-remotion';

const counter: MotionPreset = {
  schema: 1,
  component: 'Rise',
  params: {label: 'Retention', value: 87.5, unit: '%', roll: 1450},
  accent: '#BCFC35',
  format: '9:16',
  curve: 'Natural',
  speed: 1,
};

export function Root() {
  return <>
    <MotionBookScene preset="Folio" />
    <MotionBookScene preset="Relief" />
    <MotionBookScene preset="Traverse" />
    <MotionBookScene preset={counter} />
    <MotionBookScene preset="ChipExplode" />
    <MotionBookScene preset="Orbit" />
  </>;
}

registerRoot(Root);
