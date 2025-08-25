
'use server';
/**
 * @fileOverview Tools for the AI to interact with project data.
 */

import { ai } from '@/ai/genkit';
import { getTasks, getTeamMembers, getProjectLead, getMemberTasks, getDailyUpdates, updateTask } from '@/lib/firebase';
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

export const updateProjectTask = ai.defineTool(
    {
        name: 'updateProjectTask',
        description: 'Update a task in the project.',
        inputSchema: z.object({
            taskId: z.string().describe('The ID of the task to update. For example, T001.'),
            updates: z.object({
                taskName: z.string().optional(),
                owner: z.array(z.string()).optional(),
                priority: z.enum(["High", "Medium", "Low"]).optional().nullable(),
                status: z.enum(["Completed", "In Progress", "On hold", "Not Started", "Terminated"]).optional().nullable(),
                dueDate: z.string().optional().describe('Date in YYYY-MM-DD format.'),
                percentComplete: z.number().min(0).max(100).optional().nullable(),
                notes: z.string().optional(),
                blockers: z.string().optional().nullable(),
                nextSteps: z.string().optional().nullable(),
            }).describe('The fields of the task to update.'),
        }),
        outputSchema: z.any(),
    },
    async ({ taskId, updates }) => {
        return await updateTask(taskId, updates);
    }
);
