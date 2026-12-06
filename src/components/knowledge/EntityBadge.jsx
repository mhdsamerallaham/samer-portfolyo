import React from 'react';
import { Tag } from 'lucide-react';

export default function EntityBadge({ name, type = 'Thing' }) {
  return (
    <span className="ss-mono inline-flex items-center gap-1.5 px-3 py-1 bg-[#101C45] border border-[#E9E4D8]/20 text-[#E9E4D8] text-xs font-semibold hover:border-[#FF5B1F] hover:text-[#FF5B1F] transition-colors cursor-pointer">
      <Tag className="w-3 h-3 text-[#FF5B1F]" />
      <span>{name}</span>
      <span className="text-[10px] text-[#A6B2D0]">({type})</span>
    </span>
  );
}
