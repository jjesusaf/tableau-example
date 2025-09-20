import { TableauViz } from '@tableau/embedding-api-react';

export default function BasicEmbedding() {
  return (
    <TableauViz
      src="https://public.tableau.com/shared/Y3B77W24Z?:display_count=n&:origin=viz_share_link"
      toolbar="bottom"
      hideTabs
      // The version check is disabled so these samples can run against Tableau Public even when
      // the version of Tableau is incompatible with this version of the Embedding API.
      // It is recommended to remove the 'disableVersionCheck' prop in your own web applications.
      disableVersionCheck
    />
  );
}
