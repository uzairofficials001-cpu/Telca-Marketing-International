import React, { useState } from 'react';
import {
  Globe,
  MessageCircle,
  Play,
  Share2,
  Video
} from 'lucide-react';
import { SOCIAL_ICON_ASSETS } from '../utils/mediaAssets';

interface SocialChannelIconProps {
  platform?: string;
  name?: string;
  sizeClass?: string;
  roundedClass?: string;
}

export const SocialChannelIcon: React.FC<SocialChannelIconProps> = ({
  platform = '',
  name = '',
  sizeClass = 'w-9 h-9',
  roundedClass = 'rounded-xl'
}) => {
  const [imgError, setImgError] = useState(false);
  const key = (platform || name || '').toLowerCase().trim();

  const resolveLogoAsset = (): { src: string; alt: string; padded?: boolean; bg?: string } | null => {
    if (key.includes('whatsapp')) {
      return {
        src: SOCIAL_ICON_ASSETS.whatsapp,
        alt: 'WhatsApp',
        bg: 'bg-[#25D366]'
      };
    }
    if (key.includes('linkedin')) {
      return {
        src: SOCIAL_ICON_ASSETS.linkedin,
        alt: 'LinkedIn',
        bg: 'bg-[#0A66C2]'
      };
    }
    if (key.includes('instagram')) {
      return {
        src: SOCIAL_ICON_ASSETS.instagram,
        alt: 'Instagram',
        bg: 'bg-white'
      };
    }
    if (key.includes('facebook')) {
      return {
        src: SOCIAL_ICON_ASSETS.facebook,
        alt: 'Facebook',
        bg: 'bg-white',
        padded: true
      };
    }
    return null;
  };

  const logo = resolveLogoAsset();

  if (logo && !imgError) {
    return (
      <span
        className={`inline-flex items-center justify-center overflow-hidden shrink-0 ${sizeClass} ${roundedClass} ${logo.bg || 'bg-white'}`}
      >
        <img
          src={logo.src}
          alt={logo.alt}
          width={32}
          height={32}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`w-full h-full ${logo.padded ? 'object-contain p-0.5' : 'object-cover'}`}
        />
      </span>
    );
  }

  const renderFallbackIcon = () => {
    if (key.includes('whatsapp')) {
      return {
        bg: 'bg-[#25D366] text-white',
        icon: <MessageCircle className="w-4 h-4" />
      };
    }
    if (key.includes('linkedin')) {
      return {
        bg: 'bg-[#0A66C2] text-white',
        icon: <span className="font-black text-xs leading-none">in</span>
      };
    }
    if (key.includes('instagram')) {
      return {
        bg: 'bg-gradient-to-tr from-amber-500 via-pink-600 to-purple-600 text-white',
        icon: <Share2 className="w-4 h-4" />
      };
    }
    if (key.includes('facebook')) {
      return {
        bg: 'bg-[#1877F2] text-white',
        icon: <span className="font-black text-sm leading-none">f</span>
      };
    }
    if (key.includes('youtube')) {
      return {
        bg: 'bg-[#FF0000] text-white',
        icon: <Play className="w-3.5 h-3.5 fill-current" />
      };
    }
    if (key.includes('tiktok')) {
      return {
        bg: 'bg-slate-900 text-white',
        icon: <Video className="w-3.5 h-3.5" />
      };
    }
    if (key === 'x' || key.includes('twitter')) {
      return {
        bg: 'bg-slate-900 text-white',
        icon: <span className="font-black text-xs leading-none">𝕏</span>
      };
    }
    return {
      bg: 'bg-slate-700 text-white',
      icon: <Globe className="w-4 h-4" />
    };
  };

  const fallback = renderFallbackIcon();

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 ${sizeClass} ${roundedClass} ${fallback.bg}`}
    >
      {fallback.icon}
    </span>
  );
};
