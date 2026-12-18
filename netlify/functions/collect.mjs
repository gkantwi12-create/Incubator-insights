import {getStore} from '@netlify/blobs';
import {collect} from '../../lib/collect.mjs';
export default async()=>{const feed=await collect();if(feed.items.length)await getStore('incubator-insights').setJSON('source-feed',feed);return new Response(JSON.stringify({items:feed.items.length,sources:feed.sources}),{status:feed.items.length?200:503})};
