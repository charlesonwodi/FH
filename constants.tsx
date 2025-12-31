
import React from 'react';
import { Monitor, FileUp, ClipboardList } from 'lucide-react';
import { Training, TimeSlot } from './types';

export const TRAININGS: Training[] = [
  {
    id: 'general-it',
    title: 'General Computer Usage',
    description: 'Master the essentials of our IT ecosystem. From Windows shortcuts to advanced Teams collaboration.',
    topics: ['Microsoft OS Essentials', 'MS Teams Collaboration', 'SharePoint Basics', 'Calendar & Outlook Management'],
    icon: 'Monitor',
    color: 'blue'
  },
  {
    id: 'sharepoint-migration',
    title: 'SharePoint File Migration',
    description: 'Learn the correct procedures for moving files and folders from old shared drives to our modern SharePoint environment.',
    topics: ['Mapping Shared Drives', 'Metadata & Tagging', 'Permission Management', 'Bulk Upload Best Practices'],
    icon: 'FileUp',
    color: 'teal'
  },
  {
    id: 'psa-ticketing',
    title: 'PSA Ticketing System',
    description: 'Understand how to use our Professional Services Automation (PSA) tool for better support and reporting.',
    topics: ['Submitting a Ticket', 'Ticket Lifecycle', 'Priority Levels', 'Reporting Benefits for FifeHouse'],
    icon: 'ClipboardList',
    color: 'purple'
  }
];

export const INITIAL_SLOTS: TimeSlot[] = [
  {
    id: 'slot-1',
    trainingId: 'general-it',
    date: '2026-03-12',
    time: '10:00 AM',
    trainer: 'IT Admin',
    capacity: 20,
    enrolledCount: 5
  },
  {
    id: 'slot-2',
    trainingId: 'sharepoint-migration',
    date: '2026-03-14',
    time: '02:00 PM',
    trainer: 'IT Admin',
    capacity: 15,
    enrolledCount: 3
  }
];

export const TRAINING_ICONS: Record<string, React.ReactNode> = {
  Monitor: <Monitor className="w-6 h-6" />,
  FileUp: <FileUp className="w-6 h-6" />,
  ClipboardList: <ClipboardList className="w-6 h-6" />
};

export const START_DATE = new Date('2026-01-01');
export const END_DATE = new Date('2026-12-31');
