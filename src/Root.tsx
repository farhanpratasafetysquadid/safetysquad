import React from 'react';
import {Composition} from 'remotion';
import {SS006} from './SS006';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SS006"
        component={SS006}
        durationInFrames={1592}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};