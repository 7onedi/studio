'use client';
import { useState, useRef } from 'react';
import { Button, Stack, Typography, Divider, Collapse, Box } from '@mui/material';
import { IconPlus, IconChevronDown } from '@tabler/icons-react';
import ContributorCard, { Contributor } from './ContributorCard';

interface Props {
  contributors: Contributor[];
  onChange: (contributors: Contributor[]) => void;
}

const emptyContributor = (): Contributor => ({
  name: '',
  title: '',
  text: '',
  profileImg: '',
  links: { facebook: '', instagram: '', tiktok: '' },
});

export default function ContributorsList({ contributors, onChange }: Props) {
  const handleChange = (idx: number, val: Contributor) =>
    onChange(contributors.map((c, i) => i === idx ? val : c));

  const handleRemove = (idx: number) =>
    onChange(contributors.filter((_, i) => i !== idx));

  const [expanded, setExpanded] = useState(false);
  const lastRef = useRef<HTMLDivElement>(null);

  const handleAdd = () => {
    onChange([...contributors, emptyContributor()]);
    setExpanded(true);
    setTimeout(() => lastRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350);
  };

  return (
    <Stack spacing={2}>
      <Divider />
      <Stack
        direction="row" alignItems="center" justifyContent="space-between"
        onClick={() => setExpanded((v) => !v)}
        sx={{ cursor: 'pointer' }}
      >
        <Stack direction="row" spacing={1} alignItems="center">
          <IconChevronDown size={16} style={{ transform: expanded ? 'rotate(180deg)' : 'none' }} />
          <Typography variant="subtitle2" fontWeight={600}>
            Contributors ({contributors.length})
          </Typography>
        </Stack>
        <Button size="small" startIcon={<IconPlus size={14} />}
          onClick={(e) => { e.stopPropagation(); handleAdd(); }}>
          Add Contributor
        </Button>
      </Stack>

      <Collapse in={expanded}>
        <Stack spacing={2}>
          {contributors.map((c, idx) => (
            <Box key={idx} ref={idx === contributors.length - 1 ? lastRef : undefined}>
              <ContributorCard
                contributor={c}
                index={idx}
                onChange={handleChange}
                onRemove={handleRemove}
              />
            </Box>
          ))}
        </Stack>
      </Collapse>
    </Stack>
  );
}