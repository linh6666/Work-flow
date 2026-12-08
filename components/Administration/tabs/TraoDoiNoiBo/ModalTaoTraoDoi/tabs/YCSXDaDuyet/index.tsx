'use client';

import ProjectPicker from '../_shared/ProjectPicker';

export default function YCSXDaDuyetTab({ onSelectedCountChange }: { onSelectedCountChange: (count: number) => void }) {
  return <ProjectPicker mode="approved" onSelectedCountChange={onSelectedCountChange} />;
}
