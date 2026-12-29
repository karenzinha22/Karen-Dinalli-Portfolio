import { WebPortalCaseVideo } from './WebPortalCaseVideo';
import { assets } from './webportalAssets';

const VIDEO_LABEL =
  'Client search in the old platform: the user picks External Reference, types X, searches, and hovers a result to see contact information.';

export function WebPortalProblemVideo() {
  return (
    <WebPortalCaseVideo
      src={assets.problemVideo}
      poster={assets.problemVideoPoster}
      label={VIDEO_LABEL}
      caption="Client search flow"
    />
  );
}
