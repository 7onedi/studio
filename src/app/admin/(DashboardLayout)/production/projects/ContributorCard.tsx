'use client';

import { useState } from 'react';
import {
  Box, TextField, Stack, Typography, IconButton, Button, Collapse,
} from '@mui/material';
import { IconTrash, IconChevronDown } from '@tabler/icons-react';
import MediaPickerDialog, { MediaItem } from '../../components/Mediapickerdialog';

export interface Contributor {
  name: string;
  title: string;
  text: string;
  profileImg: string;
  links: {
    facebook?: string;
    instagram?: string;
    tiktok?: string;
  };
}

interface Props {
  contributor: Contributor;
  index: number;
  onChange: (idx: number, val: Contributor) => void;
  onRemove: (idx: number) => void;
}

export default function ContributorCard({ contributor, index, onChange, onRemove }: Props) {
  const update = (field: keyof Contributor, val: any) =>
    onChange(index, { ...contributor, [field]: val });

  const updateLink = (field: keyof Contributor['links'], val: string) =>
    onChange(index, { ...contributor, links: { ...contributor.links, [field]: val } });

  const [pickerOpen, setPickerOpen] = useState(false);

  const [expanded, setExpanded] = useState(() => !contributor.name);

  return (
    <Box sx={{ border: '1px solid', borderColor: 'grey.200', borderRadius: 2, p: 2 }}>
      <Stack
        direction="row" justifyContent="space-between" alignItems="center"
        onClick={() => setExpanded((v) => !v)}
        sx={{ cursor: 'pointer' }}
      >
        <Stack direction="row" spacing={1} alignItems="center">
          <IconChevronDown size={16} style={{ transform: expanded ? 'rotate(180deg)' : 'none' }} />
          <Typography variant="subtitle2" fontWeight={600}>
            {contributor.name || `Contributor ${index + 1}`}
          </Typography>
        </Stack>
        <IconButton size="small" color="error" onClick={(e) => { e.stopPropagation(); onRemove(index); }}>
          <IconTrash size={16} />
        </IconButton>
      </Stack>
      <Collapse in={expanded}>
      <Stack spacing={2} mt={2}>
        {/* Фото */}
        <Box>
          <Typography variant="body2" color="text.secondary" mb={1}>Profile Image</Typography>
          <Stack direction="row" spacing={2} alignItems="center">
            {contributor.profileImg && (
              <Box
                component="img"
                src={contributor.profileImg}
                sx={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover' }}
              />
            )}
            <Button variant="outlined" size="small" onClick={() => setPickerOpen(true)}>
              {contributor.profileImg ? 'Change' : 'Select'}
            </Button>
            <MediaPickerDialog
              open={pickerOpen}
              onClose={() => setPickerOpen(false)}
              selected={null}
              onSelect={(item: MediaItem) => update('profileImg', item.url)}
            />
          </Stack>
        </Box>

        <TextField
          label="Name" value={contributor.name} size="small" fullWidth
          onChange={(e) => update('name', e.target.value)}
        />
        <TextField
          label="Position / Role" value={contributor.title} size="small" fullWidth
          onChange={(e) => update('title', e.target.value)}
        />
        <TextField
          label="Description" value={contributor.text} size="small" fullWidth multiline minRows={2}
          onChange={(e) => update('text', e.target.value)}
        />

        {/* Соцмережі */}
        <Typography variant="caption" color="text.secondary">Social Media</Typography>
        <Stack direction="row" spacing={1}>
          <TextField
            label="Instagram" value={contributor.links.instagram ?? ''} size="small" fullWidth
            onChange={(e) => updateLink('instagram', e.target.value)}
          />
          <TextField
            label="Facebook" value={contributor.links.facebook ?? ''} size="small" fullWidth
            onChange={(e) => updateLink('facebook', e.target.value)}
          />
          <TextField
            label="TikTok" value={contributor.links.tiktok ?? ''} size="small" fullWidth
            onChange={(e) => updateLink('tiktok', e.target.value)}
          />
        </Stack>
      </Stack>
      </Collapse>
    </Box>
  );
}