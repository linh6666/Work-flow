'use client';

import ProjectPicker from '../_shared/ProjectPicker';

export default function DuAnDangThucHienTab({ onSelectedCountChange }: { onSelectedCountChange: (count: number) => void }) {
  return <ProjectPicker mode="active" onSelectedCountChange={onSelectedCountChange} />;
}
