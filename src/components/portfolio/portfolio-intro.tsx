import {ArrowDown} from "lucide-react";
import type {DeviceStory} from "./device-story";

type IntroCopy = {
  identity: string;
  heading: [string, string];
  description: string;
  work: string;
  scroll: string;
  stages: [string, string, string];
};

export function PortfolioIntro({copy, story}: {copy: IntroCopy; story: DeviceStory}) {
  return (
    <section id="home" className="journey" data-world-chapter aria-labelledby="intro-title">
      <div className="journey-inner site-wrap">
        <div className="journey-copy">
          <p className="eyebrow journey-identity"><span />{copy.identity}</p>
          <h1 id="intro-title" className="journey-title">{copy.heading[0]} <em>{copy.heading[1]}</em></h1>
          <p className="journey-description">{copy.description}</p>
          <a className="journey-cta" href="#case-studies">{copy.work}<ArrowDown size={17} aria-hidden="true" /></a>
        </div>
        <div className="sr-only">
          <h2>{story.inbox}</h2>
          <ul>{story.briefs.map((brief, index) => <li key={brief}><bdi>{story.senders[index]}</bdi> · {brief}</li>)}</ul>
          <p>{story.workspace} · {story.preview}</p>
        </div>
        <div className="journey-meter" aria-hidden="true">
          <span className="journey-scroll"><ArrowDown size={15} />{copy.scroll}</span>
          <div className="journey-progress"><span /></div>
          <ol className="journey-stages">
            {copy.stages.map((stage, index) => <li key={stage} data-stage={["brief", "sketch", "design"][index]}>{stage}</li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}
