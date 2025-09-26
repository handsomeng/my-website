import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, PenTool } from 'lucide-react';
import { useIsMobile } from '../../design-system';

/**
 * RecentlySection - 最近在做的事情
 * 展示当前专注的活动，包含诗歌横滑展示
 */
export const RecentlySection = ({ 
  className = ""
}) => {
  const isMobile = useIsMobile();
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // 诗歌数据
  const poems = [
    {
      id: 1,
      title: "橘子小姐",
      content: "从橙色喝到透明\n从清醒喝到微醺\n这一杯，不浓不淡\n刚刚好，像你\n\n酒意随灯光晃动\n未来也跟着轻盈起来\n绿树、湖泊、微风，还有星空\n\n这些年啊\n无数个北京的凌晨\n多的是平平无奇\n\n可今夜\n我闭上眼\n努力纪念着\n笑声被凉风吹远",
      date: "2025年6月7日"
    },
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

  // 检查滚动状态
  const checkScrollPosition = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  // 滚动函数
  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = isMobile ? 280 : 320;
      const newScrollLeft = scrollRef.current.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
      
      scrollRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      });
      
      setTimeout(checkScrollPosition, 300);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
        ease: "easeOut"
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const poemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <motion.section 
      className={`py-16 px-6 ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* 主标题区域 */}
        <motion.div 
          className="text-center mb-16"
          variants={itemVariants}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <PenTool size={24} className="text-[#0E352C]" />
            <h2 
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 300,
                fontSize: '2.5rem',
                lineHeight: 1.12,
                letterSpacing: '-0.01em',
                color: '#E9EBDF'
              }}
            >
              一些诗
            </h2>
          </div>
          <p 
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 400,
              fontSize: '13.34px',
              lineHeight: 1.05,
              color: '#8B867F'
            }}
          >
            最近在练习写诗，如果你也喜欢，欢迎跟我交流
          </p>
        </motion.div>

        {/* 诗歌横滑展示 */}
        <motion.div 
          className="relative"
          variants={itemVariants}
        >
          {/* 滚动容器 */}
          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
            style={{ 
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitScrollbar: { display: 'none' }
            }}
            onScroll={checkScrollPosition}
          >
            {poems.map((poem, index) => (
              <motion.div
                key={poem.id}
                className="flex-shrink-0"
                variants={poemVariants}
                custom={index}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div className="bg-[#242424] border border-[#433E38] rounded-xl p-6 w-72 h-96 hover:border-[#CBCCC4] transition-all duration-300 flex flex-col">
                  {/* 诗歌标题 */}
                  <div className="mb-4">
                    <h3 
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 300,
                        fontSize: '1.25rem',
                        lineHeight: 1.29,
                        letterSpacing: '-0.01em',
                        color: '#E9EBDF',
                        marginBottom: '0.5rem'
                      }}
                    >
                      {poem.title}
                    </h3>
                    <p 
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 400,
                        fontSize: '12px',
                        color: '#8B867F'
                      }}
                    >
                      {poem.date}
                    </p>
                  </div>

                  {/* 诗歌内容 */}
                  <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-[#433E38] hover:scrollbar-thumb-[#CBCCC4] py-2">
                    <p 
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 400,
                        fontSize: '15px',
                        lineHeight: 1.7,
                        color: '#CBCCC4',
                        textAlign: 'center',
                        whiteSpace: 'pre-line',
                        padding: '8px 4px'
                      }}
                    >
                      {poem.content}
                    </p>
                  </div>

                  {/* 装饰元素 */}
                  <div className="flex justify-center mt-4">
                    <div className="w-8 h-px bg-gradient-to-r from-transparent via-[#433E38] to-transparent"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* 左滚动按钮 */}
          {canScrollLeft && (
            <motion.button
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-[#242424] border border-[#433E38] rounded-full p-3 shadow-lg hover:border-[#CBCCC4] transition-all duration-300"
              onClick={() => scroll('left')}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronLeft size={20} className="text-[#E9EBDF]" />
            </motion.button>
          )}

          {/* 右滚动按钮 */}
          {canScrollRight && (
            <motion.button
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-[#242424] border border-[#433E38] rounded-full p-3 shadow-lg hover:border-[#CBCCC4] transition-all duration-300"
              onClick={() => scroll('right')}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronRight size={20} className="text-[#E9EBDF]" />
            </motion.button>
          )}
        </motion.div>

      </div>

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-thin {
          scrollbar-width: thin;
        }
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        .scrollbar-track-transparent::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollbar-thumb-\\[\\#433E38\\]::-webkit-scrollbar-thumb {
          background-color: #433E38;
          border-radius: 2px;
        }
        .scrollbar-thumb-\\[\\#433E38\\]::-webkit-scrollbar-thumb:hover {
          background-color: #CBCCC4;
        }
      `}</style>
    </motion.section>
  );
};

export default RecentlySection;
