import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Section, SectionHeader, CARD } from '../ui.jsx';

/**
 * RecentlySection - 一些诗
 * 横向滑动的诗卡。手机直接用手滑，桌面用标题右侧的左右按钮。
 */
export const RecentlySection = () => {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // 诗歌数据
  const poems = [
    {
      id: 2,
      title: "阳光落在猫背上",
      content: "阳光落下时\n猫没动\n它早就熟练了\n在温柔里打盹儿\n\n我伸手摸了摸\n那一团发亮的安静\n呼吸也松软起来\n\n这就是猫的磁场吧\n它只管躺下\n世界会自己靠近\n\n又随手地\n消散一切烦闷\n这一整天\n我都不想浪费语言了",
      date: "2025年5月31日"
    },
    {
      id: 3,
      title: "晚风",
      content: "我把一天最美好的时刻\n送给了别离\n\n让晚风安抚所有\n它温柔地绕过电线杆\n不碰我，也不说话\n不会执意吹干脸上的泪\n而是默默送它一程\n\n等到那个身影\n彻底融化在黑夜里\n风也停了\n\n街灯开始像旧照片\n变得模糊不清\n我也转身离开",
      date: "2025年6月17日"
    },
    {
      id: 4,
      title: "冰块",
      content: "他丢了一块冰\n在鼓着气泡的酒里\n\n轻轻晃动\n冰块发出清脆的声音\n像是要说点什么\n可刚一张口\n就安静了下来\n\n六月的烈日毫不客气\n晃得人不敢直视\n也像她解决不了的难题\n\n她不知该看向哪里了\n只好盯着那块冰\n\n它没了棱角\n越来越小\n最终在气泡间\n悄悄消失\n\n仿佛从未存在过\n就像她自己一样",
      date: "2025年6月1日"
    },
    {
      id: 5,
      title: "旧椅",
      content: "在仅存的那些照片里，\n我最常回看的，\n是一张墨绿色旧椅。\n\n那是最炎热的夏天，\n恨不得蒸发掉所有精气神。\n所有人都悄声午睡着。\n\n空气里静得很，\n只有热气不懂事地乱跳。\n你把客厅的门半打开，\n用那旧椅子挡在中间，\n招呼所有穿堂的风。\n\n可依然不见凉快啊，\n你热得满头大汗。\n却用手里的扇子，\n一直给我扇风。\n\n我抬手，\n拍下了那张照片。\n旧椅子孤零零地站着，\n勤恳守卫这个家。\n\n直到多年后，\n我不小心点开那张图，\n竟从照片里听到了——\n你说的一句悄悄话。",
      date: "2025年5月30日"
    },
    {
      id: 6,
      title: "屋顶的风",
      content: "在老家的屋顶躺着\n是我小时候最惬意的时光\n\n树荫挡住阳光\n旁边一片暴晒的玉米地\n两只猫围着我打转\n脏兮兮的，却呼噜噜地安心\n\n树荫下的风\n吹起来不像夏天\n反倒像刚咬了一口的冰棍\n一下子凉到了心里\n\n我脑袋里乱七八糟地想\n看着树影窸窣地晃\n像是另一个世界的语言\n\n屋檐下，大人们在忙：\n一帮人打牌，一帮人做饭\n嘈杂、热闹，夹杂着吵架和笑声\n我从不想加入其中\n只想安静地\n吹我自己的风",
      date: "2025年6月12日"
    },
    {
      id: 7,
      title: "锋利的双手",
      content: "苦苦支撑的\n一个不堪一击的念头\n抵挡着所有睡意\n\n谎言从不会守口如瓶\n总是轻易被打破\n\n所以疼痛的秘密\n集体往身体里汇聚\n凝结成锁链\n用那些名字和对话\n把此刻捆成哑巴\n\n夜晚所剩无几了\n只留给我呼吸声\n和秒针嘀嗒的倒计时\n\n提醒我时间飞逝\n也握住了我\n明亮又锋利的双手",
      date: "2025年5月30日"
    },
    {
      id: 8,
      title: "相遇和分开",
      content: "没有任何人\n能体验任何人的完整\n\n相遇是把热泪\n当作胶水\n拼凑彼此所有碎片\n\n分开则是掰碎\n一切念头\n直到无法找回原委\n\n祝福和怨恨\n都在嘴唇颤抖的时候\n被沉默硬塞回胸腔\n\n无非是\n谁转身快一些\n谁又反应慢一点\n\n人生三万天\n终点都是一样的终点",
      date: "2025年5月31日"
    }
  ];
  const checkScrollPosition = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1);
  };

  const scroll = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction === 'left' ? -608 : 608, behavior: 'smooth' });
  };

  const btn =
    'flex h-9 w-9 items-center justify-center rounded-full border border-[#302E2B] bg-[#1A1A19] text-[#E9EBDF] transition-colors hover:border-[#5A5650] disabled:cursor-default disabled:opacity-35 disabled:hover:border-[#302E2B]';

  return (
    <Section id="recently">
      <SectionHeader
        index="08"
        title="一些诗"
        subtitle="最近在练习写诗，如果你也喜欢，欢迎跟我交流。"
        action={
          <div className="hidden gap-2 md:flex">
            <button type="button" aria-label="往前" className={btn} disabled={!canScrollLeft} onClick={() => scroll('left')}>
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button type="button" aria-label="往后" className={btn} disabled={!canScrollRight} onClick={() => scroll('right')}>
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        }
      />

      <div
        ref={scrollRef}
        onScroll={checkScrollPosition}
        className="fx-poems no-scrollbar -mx-6 flex snap-x gap-4 overflow-x-auto px-6 pb-2 md:mx-0 md:px-0"
      >
        {poems.map((poem) => (
          <article key={poem.id} className={`${CARD} flex h-[400px] w-[272px] flex-none snap-start flex-col p-6 md:w-[288px]`}>
            <h3 className="font-poem text-[1.25rem] leading-snug text-[#F2F1EA]">{poem.title}</h3>
            <p className="mt-1.5 text-[12px] text-[#8B867F]">{poem.date}</p>
            <div className="poem-body thin-scrollbar mt-4 flex-1 overflow-y-auto border-t border-[#272624] pt-4">
              <p className="whitespace-pre-line font-poem text-[15px] leading-[1.9] text-[#C4C5BB]">{poem.content}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
};

export default RecentlySection;
