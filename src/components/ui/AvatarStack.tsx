import { memo } from "react";

interface AvatarProps {
  id: string;
  src: string;
  alt: string;
}

export const avatarData: AvatarProps[] = [
  {
    id: "avatar-1",
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=80",
    alt: "Innovator Team Member 1",
  },
  {
    id: "avatar-2",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=80",
    alt: "Innovator Team Member 2",
  }
];

interface AvatarStackProps {
  avatars: AvatarProps[];
  labelTop: string;
  labelBottom: string;
}

export const AvatarStack = memo(function AvatarStack({ avatars, labelTop, labelBottom }: AvatarStackProps) {
  return (
    <div id="avatar-stack-container" className="flex items-center gap-3">
      <div className="flex -space-x-2.5">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-coral to-coral-dark border border-black flex items-center justify-center text-[8.5px] font-mono font-medium text-white shadow-md z-20">
          1M+
        </div>
        {avatars.map((avatar, index) => (
          <img
            key={avatar.id}
            src={avatar.src}
            alt={avatar.alt}
            referrerPolicy="no-referrer"
            className="w-8 h-8 rounded-full border border-black bg-neutral-900 object-cover shadow-md"
            style={{ zIndex: 10 - index }}
          />
        ))}
      </div>

      <div className="text-left">
        <p className="text-[11px] font-mono text-neutral-400 leading-tight">
          {labelTop}
        </p>
        <p className="text-[11px] font-mono text-neutral-500 leading-tight">
          {labelBottom}
        </p>
      </div>
    </div>
  );
});
