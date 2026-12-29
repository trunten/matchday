'use strict';
const assert=require('assert').strict;
const {filter,target}=require('./app/service/index.js');
assert.equal(target('/tv').hostname,'www.youtube.com');
assert.equal(target('/_cdn/media.googlevideo.com/video').hostname,'media.googlevideo.com');
for(const path of ['/unknown','//example.org','/_cdn/example.org','/_cdn/fakegooglevideo.com','/_cdn/ytimg.com:123/','/_cdn/ytimg.com@example.com/']){
  assert.equal(target(path),null);
}
assert.deepEqual(filter({playerAds:[1],playerResponse:{adSlots:[1],adPlacements:[2],videoDetails:{lengthSeconds:'440'}}}),
  {playerAds:[],playerResponse:{adSlots:[],adPlacements:[],videoDetails:{lengthSeconds:'440'}}});
const vm=require('vm'),fs=require('fs');
const c=vm.createContext({leagues:['men','champ','league1','league2','women'],isHighlight:t=>t.includes('Highlights'),isExtended:t=>t.includes('Extended')});
for(const f of ['durations','providers'])vm.runInContext(fs.readFileSync(__dirname+'/app/'+f+'.js','utf8'),c);
const sample={title:'Highlights',published:Date.now(),section:'league2',club:'Example',id:'abcdefghijk'};
assert(c.wanted(sample));
assert(!c.wanted({...sample,title:'Highlights | FIFA 26'}));
assert(!c.wanted({...sample,published:Date.now()-36*86400000}));
assert(!c.wanted({...sample,kind:'fan'}));
assert(!c.longCut({...sample,seconds:359,title:'Extended Highlights'}));
assert(c.longCut({...sample,seconds:360}));
assert(!c.safeFilm('https://example.org/film.mp4'));
assert(c.safeFilm('https://stream.mux.com/example.m3u8'));
console.log('Service and provider checks passed');
