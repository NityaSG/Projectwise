
'use server';
/**
 * @fileOverview Tools for the AI to interact with project data.
 */

import { ai } from '@/ai/genkit';
import { getTasks, getTeamMembers, getProjectLead, getMemberTasks, getDailyUpdates } from '@/lib/firebase';
import { z } from 'zod';

export const getProjectTasks = ai.defineTool(
  {
    name: 'getProjectTasks',
    description: 'Get a list of all tasks in the project.',
    outputSchema: z.any(),
  },
  async () => {
    return await getTasks();
  }
);

export const getTasksByOwner = ai.defineTool(
    {
      name: 'getTasksByOwner',
      description: 'Get a list of tasks assigned to a specific team member.',
      inputSchema: z.object({
        ownerName: z.string().describe('The name of the team member.'),
      }),
      outputSchema: z.any(),
    },
    async ({ ownerName }) => {
      return await getMemberTasks(ownerName);
    }
  );

export const getAllTeamMembers = ai.defineTool(
  {
    name: 'getAllTeamMembers',
    description: 'Get a list of all team members.',
    outputSchema: z.any(),
  },
  async () => {
    return await getTeamMembers();
  }
);

export const getTheProjectLead = ai.defineTool(
  {
    name: 'getTheProjectLead',
    description: 'Get the team member who is the project lead.',
    outputSchema: z.any(),
  },
  async () => {
    return await getProjectLead();
  }
);

export const getTeamMemberDailyUpdates = ai.defineTool(
    {
        name: 'getTeamMemberDailyUpdates',
        description: 'Get the daily updates for all team members.',
        outputSchema: z.any(),
    },
    async () => {
        return await getDailyUpdates();
    }
);
