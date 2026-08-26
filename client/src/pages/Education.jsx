import React from "react";
import { BsSubscript } from "react-icons/bs";
import { FcGraduationCap } from "react-icons/fc";
import { TbNumber10Small,TbNumber12Small } from "react-icons/tb";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { Slide } from "react-reveal";

export default function Education() {
  return (
    
    <div id="education" className="media-education flex flex-col py-8 gap-8 m-auto min-h-[500px] bg-green-100 w-[75vw] my-[100px] rounded-lg shadow">
      <Slide top>
      <div className="text-center font-semibold text-5xl main-heading text-[#2eb951]">Education</div>
      </Slide>
      <div>
        <div>
          <VerticalTimeline>
            <VerticalTimelineElement
              className="vertical-timeline-element--work "
              contentStyle={{ background: "#fff", color: "#38ce3a" }}
              contentArrowStyle={{
                borderRight: "7px solid #fff ",
              }}
              date="2026-28"
              iconStyle={{ background: "#38ce3a", color: "#fff"  }}
              icon={<FcGraduationCap />}
            >
              <h3 className="vertical-timeline-element-title heading text-xl">
                MCA
              </h3>
              <h4 className="vertical-timeline-element-subtitle capitalize heading text-xl">IGDTUW</h4>
            </VerticalTimelineElement>
            <VerticalTimelineElement
              className="vertical-timeline-element--work "
              contentStyle={{ background: "#fff", color: "#38ce3a" }}
              contentArrowStyle={{
                borderRight: "7px solid #fff ",
              }}
              date="2022-25"
              iconStyle={{ background: "#38ce3a", color: "#fff"  }}
              icon={<FcGraduationCap />}
            >
              <h3 className="vertical-timeline-element-title heading text-xl">
                BCA
              </h3>
              <h4 className="vertical-timeline-element-subtitle capitalize heading text-xl">jagan institute of management studies</h4>
            </VerticalTimelineElement>
            <VerticalTimelineElement
              className="vertical-timeline-element--work "
              contentStyle={{ background: "#fff", color: "#38ce3a" }}
              contentArrowStyle={{
                borderRight: "7px solid #fff ",
              }}
              date="2021-22"
              iconStyle={{ background: "#38ce3a", color: "#fff"  }}
              icon={<TbNumber12Small />}
            >
              <h3 className="vertical-timeline-element-title heading text-xl">
                12<sup>th</sup>
              </h3>
              <h4 className="vertical-timeline-element-subtitle capitalize heading text-xl">citizen model school</h4>
            </VerticalTimelineElement>
            <VerticalTimelineElement
              className="vertical-timeline-element--work "
              contentStyle={{ background: "#fff", color: "#38ce3a" }}
              contentArrowStyle={{
                borderRight: "7px solid #fff ",
              }}
              date="2019-20"
              iconStyle={{ background: "#38ce3a", color: "#fff"  }}
              icon={<TbNumber10Small />}
            >
              <h3 className="vertical-timeline-element-title heading text-xl">
                10<sup>th</sup>
              </h3>
              <h4 className="vertical-timeline-element-subtitle capitalize heading text-xl">citizen model school</h4>
            </VerticalTimelineElement>
            
            
          </VerticalTimeline>
        </div>
      </div>
    </div>
    
  );
}
