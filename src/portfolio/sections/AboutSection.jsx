import React from 'react';
import { Rocket, Music, Star, Heart, Car, PenTool } from 'lucide-react';
import { Section, SectionHeader, STRIP, CELL } from '../ui.jsx';

/**
 * AboutSection - 关于我
 * 工作以外的兴趣，六个小格拼成一块，图标、标题、一句话。
 */
const interests = [
  { title: '马斯克的一切', description: '特斯拉、SpaceX、脑机接口、Boring Company …', Icon: Rocket },
  { title: '说唱', description: '中文说唱，韩文说唱，一切说唱', Icon: Music },
  { title: '科技圈大小事', description: '前些年疯狂关注手机，这几年疯狂关注新能源汽车的发展', Icon: Car },
  { title: '欧美音乐', description: 'Justin Bieber、黄老板、Post Malone、Justin Timberlake、Maroon 5、Kdot …', Icon: Star },
  { title: '顶级话唠', description: '爱写东西，日更 600+天，偶尔还写写诗，每天能发 10 条即刻', Icon: PenTool },
  { title: '养猫', description: '我们养了两只猫，一只叫达浪，9 岁的狸花，一只叫奶油，2 岁的胖橘', Icon: Heart },
];

export const AboutSection = () => (
  <Section id="about">
    <SectionHeader index="07" title="关于我" subtitle="工作以外，我对这些感兴趣，欢迎随时跟我交流。" />
    <ul className={`${STRIP} sm:grid-cols-2 lg:grid-cols-3`}>
      {interests.map(({ title, description, Icon }) => (
        <li key={title} className={`${CELL} flex gap-4 p-5 md:p-6`}>
          <span className="flex h-9 w-9 flex-none items-center justify-center rounded-[10px] border border-[#302E2B] bg-[#1F1F1D] text-[#9CC7B0]">
            <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h3 className="text-[15.5px] font-semibold leading-snug text-[#F2F1EA]">{title}</h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.7] text-[#A9A9A0]">{description}</p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
);

export default AboutSection;
