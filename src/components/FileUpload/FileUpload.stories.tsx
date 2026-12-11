import { useCallback, useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ImageUp } from 'lucide-react';

import { Box } from '../Box';
import { Stack } from '../Stack';
import { Text } from '../Text';
import { Dropzone } from './Dropzone';
import { FileUpload } from './FileUpload';
import type {
  FileRejection,
  FileUploadFileState,
  FileUploadProps,
} from './types';

const sizes = ['sm', 'md', 'lg'] as const;
const MB = 1024 * 1024;

const meta: Meta<FileUploadProps> = {
  title: 'Components/FileUpload',
  component: FileUpload,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    controls: {
      sort: 'none',
    },
    docs: {
      description: {
        component: `
FileUpload is a file field: a label, a drop zone, the selected files with remove buttons, and helper or error text. It selects and validates files; uploading them is up to you.

Behaviour:

- Click, press Enter/Space, or drag files onto the zone. The value is a \`File[]\`: uncontrolled with \`defaultValue\`, or controlled with \`value\` and \`onValueChange\`.
- \`accept\` uses the native syntax (\`image/*,.pdf\`). \`minSize\`, \`maxSize\` (bytes) and \`maxFiles\` limit what's added; duplicates are skipped. Rejected files are listed with the reason and passed to \`onReject\`.
- Without \`multiple\`, a new file replaces the current one. At \`maxFiles\` the zone is disabled until a file is removed.
- \`getFileState(file)\` returns \`{ progress, error, description }\` to show upload progress or failures per file.
- The hint under the title is built from \`accept\`, \`maxSize\` and \`maxFiles\`; override it with \`hint\`, or hide it with \`hint={null}\`.
- With \`name\`, a hidden input carries the files on a normal form submit.

Accessibility:

- The zone wraps a real, visually hidden \`<input type="file">\`, so keyboard and screen reader support is native. The field label names it; the hint and caption describe it.
- Additions, removals and rejections are announced through a polite live region.
- Removing a file moves focus to the next file's remove button, so keyboard users keep their place.
- \`Dropzone\` is exported on its own for custom file lists.
        `,
      },
    },
  },
  decorators: [
    (Story, context) => {
      if (context.viewMode === 'docs') {
        return (
          <Box style={{ width: 480 }}>
            <Story />
          </Box>
        );
      }

      return (
        <Box padding={12} style={{ width: 560 }}>
          <Story />
        </Box>
      );
    },
  ],
  argTypes: {
    label: {
      control: 'text',
      table: {
        category: 'Content',
      },
    },
    caption: {
      control: 'text',
      table: {
        category: 'Content',
      },
    },
    error: {
      control: 'text',
      table: {
        category: 'Content',
      },
    },
    hint: {
      control: 'text',
      table: {
        category: 'Content',
      },
    },
    accept: {
      control: 'text',
      table: {
        category: 'Validation',
      },
    },
    maxSize: {
      control: 'number',
      table: {
        category: 'Validation',
      },
    },
    maxFiles: {
      control: 'number',
      table: {
        category: 'Validation',
      },
    },
    multiple: {
      control: 'boolean',
      table: {
        category: 'Behaviour',
      },
    },
    showPreviews: {
      control: 'boolean',
      table: {
        category: 'Behaviour',
      },
    },
    size: {
      control: { type: 'radio' },
      options: sizes,
      table: {
        category: 'Appearance',
      },
    },
    required: {
      control: 'boolean',
      table: {
        category: 'State',
      },
    },
    disabled: {
      control: 'boolean',
      table: {
        category: 'State',
      },
    },
  },
  args: {
    label: 'Attachments',
    multiple: true,
    size: 'md',
    showPreviews: true,
    required: false,
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<FileUploadProps>;

export const Default: Story = {
  name: 'Playground',
};

export const Images: Story = {
  name: 'Images with Limits',
  args: {
    label: 'Product photos',
    accept: 'image/png,image/jpeg,image/webp',
    maxSize: 5 * MB,
    maxFiles: 4,
    caption: 'The first photo is used as the cover image.',
  },
};

export const SingleFile: Story = {
  name: 'Single File',
  args: {
    label: 'CV',
    multiple: false,
    accept: '.pdf,.doc,.docx',
    maxSize: 10 * MB,
    required: true,
  },
};

const simulatedProgress = (file: File) => (file.size % 7) + 8;

function UploadExample() {
  const [files, setFiles] = useState<File[]>([]);
  const [progress, setProgress] = useState<Map<File, number>>(new Map());

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(previous => {
        const next = new Map(previous);

        files.forEach(file => {
          const current = next.get(file) ?? 0;

          if (current < 100) {
            next.set(file, Math.min(100, current + simulatedProgress(file)));
          }
        });

        return next;
      });
    }, 250);

    return () => clearInterval(timer);
  }, [files]);

  const getFileState = useCallback(
    (file: File): FileUploadFileState => {
      const current = progress.get(file) ?? 0;

      if (/fail/i.test(file.name) && current >= 60) {
        return { error: 'Upload failed. Remove the file and try again.' };
      }

      return current >= 100
        ? { description: 'Uploaded' }
        : { progress: current };
    },
    [progress],
  );

  return (
    <FileUpload
      caption='Files whose name contains "fail" stop at 60% to show an error.'
      getFileState={getFileState}
      label='Upload documents'
      multiple
      onValueChange={setFiles}
      value={files}
    />
  );
}

export const UploadProgress: Story = {
  name: 'Upload Progress',
  render: () => <UploadExample />,
};

export const WithError: Story = {
  name: 'With Error',
  args: {
    label: 'Proof of address',
    multiple: false,
    accept: '.pdf,image/*',
    error: 'Upload a document dated within the last 3 months.',
  },
};

export const Disabled: Story = {
  name: 'Disabled',
  args: {
    disabled: true,
    caption: 'Uploads are paused during maintenance.',
  },
};

export const Sizes: Story = {
  name: 'Sizes',
  render: () => (
    <Stack gap={6}>
      {sizes.map(size => (
        <FileUpload
          key={size}
          accept='image/*'
          label={`Size ${size}`}
          size={size}
        />
      ))}
    </Stack>
  ),
};

function DropzoneExample() {
  const [message, setMessage] = useState('Nothing dropped yet.');
  const handleDrop = useCallback(
    (accepted: File[], rejected: FileRejection[]) => {
      setMessage(
        `Accepted: ${accepted.map(file => file.name).join(', ') || 'none'}. Rejected: ${rejected.map(({ file }) => file.name).join(', ') || 'none'}.`,
      );
    },
    [],
  );

  return (
    <Stack gap={3}>
      <Dropzone
        accept='image/*'
        aria-label='Upload a profile photo'
        hint='Square images look best · Up to 2 MB'
        icon={ImageUp}
        maxSize={2 * MB}
        onDrop={handleDrop}
        size='lg'
        title='Drop a profile photo'
      />
      <Text color='caption' size='sm'>
        {message}
      </Text>
    </Stack>
  );
}

export const StandaloneDropzone: Story = {
  name: 'Standalone Dropzone',
  render: () => <DropzoneExample />,
  parameters: {
    docs: {
      description: {
        story:
          '`Dropzone` alone reports accepted and rejected files through `onDrop`, for building your own file list.',
      },
    },
  },
};
