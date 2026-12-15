import { memo } from 'react';
import { CONFIG } from '../config';
import { roman } from '../lib/utils';
import { LivePicture } from './Decor';

export default memo(function Story() {
  return (
    <section id="story" aria-label="Our story">
      <div className="story-pin">
        <div className="story-head eyebrow">Our story</div>
        <div className="story-media">
          {CONFIG.story.map((s, i) => <div className="story-img" key={i}><LivePicture name={s.img} sketch /></div>)}
        </div>
        <div className="story-text">
          {CONFIG.story.map((s, i) => (
            <div className="chapter" key={i}><span className="num">{roman[i]}.</span><h3>{s.title}</h3><p>{s.text}</p></div>
          ))}
        </div>
        <div className="story-dots" id="storyDots" aria-hidden="true">
          {CONFIG.story.map((_, i) => <i key={i} className={i ? undefined : 'on'} />)}
        </div>
      </div>
    </section>
  );
});
