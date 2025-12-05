"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  Banner,
  BannerClose,
  BannerIcon,
  BannerTitle,
} from "@/components/kibo-ui/banner";
import { CircleAlert } from "lucide-react";

const Flag = () => {
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [announcement, setAnnouncement] = useState("此為公告預留顯示區塊，目前尚無即時公告/最新消息。");
  const bannerRef = useRef<HTMLDivElement>(null);

  // 获取公告数据
  useEffect(() => {
    const fetchAnnouncement = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_RDRAID5_API_URL;
        if (!apiUrl) {
          console.warn('NEXT_PUBLIC_RDRAID5_API_URL is not defined');
          return;
        }

        const response = await fetch(`${apiUrl}/api/Marquee`);
        if (response.ok) {
          const data = await response.json();
          // 假设 API 返回的数据格式为 { message: "公告内容" } 或类似结构
          // 请根据实际 API 返回格式调整
          if (data && data.message) {
            setAnnouncement(data.message);
          } else if (typeof data === 'string' && data.trim()) {
            setAnnouncement(data);
          }
        }
      } catch (error) {
        console.error('Failed to fetch announcement:', error);
        // 保持默认消息
      }
    };

    fetchAnnouncement();
  }, []);

  // 确保组件已挂载
  useEffect(() => {
    setMounted(true);
  }, []);

  // 使用 useLayoutEffect 在渲染前同步更新高度
  useLayoutEffect(() => {
    const updateHeight = () => {
      if (bannerRef.current) {
        const height = visible ? bannerRef.current.offsetHeight : 0;
        document.documentElement.style.setProperty('--flag-height', `${height}px`);
      }
    };

    updateHeight();
  }, [visible]);

  useEffect(() => {
    const updateHeight = () => {
      if (bannerRef.current) {
        const height = visible ? bannerRef.current.offsetHeight : 0;
        document.documentElement.style.setProperty('--flag-height', `${height}px`);
      }
    };

    // 监听窗口大小变化，以防 banner 高度改变
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, [visible]);

  // 避免 hydration 不匹配，在客户端挂载前不渲染
  if (!mounted) {
    return <div ref={bannerRef} style={{ height: '40px' }} />
  }

  return (
    <div ref={bannerRef}>
      <Banner visible={visible} onClose={() => setVisible(false)}>
        <BannerIcon icon={CircleAlert} />
        <BannerTitle>{announcement}</BannerTitle>
        <BannerClose />
      </Banner>
    </div>
  );
};

export default Flag;
