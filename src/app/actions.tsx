'use server';

import { createAI, getMutableAIState, streamUI } from 'ai/rsc';
import { google } from '@ai-sdk/google';
import { z } from 'zod';
import { ReactNode } from 'react';
import { nanoid } from 'nanoid';
import { MapWidget } from '@/components/dashboard/map-widget';
import { ChecklistWidget } from '@/components/dashboard/checklist-widget';
import { BudgetWidget } from '@/components/dashboard/budget-widget';

export interface ServerMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ClientMessage {
  id: string;
  role: 'user' | 'assistant';
  display: ReactNode;
}

export async function submitUserMessage(input: string): Promise<ClientMessage> {
  'use server';

  const history = getMutableAIState();

  history.update([
    ...history.get(),
    {
      role: 'user',
      content: input,
    },
  ]);

  const result = await streamUI({
    model: google('gemini-2.5-flash'),
    initial: (
      <div className="glass rounded-2xl p-4 shadow-lg">
        <div className="flex items-center gap-2 text-slate-500">
          <div className="flex gap-1">
            <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
          <span className="text-sm">Generating your dashboard...</span>
        </div>
      </div>
    ),
    system: `You are a helpful assistant designed to help users plan tasks and trips.
    If a user asks to plan a trip, use the 'planTrip' tool to show them a map, a packing list, and a budget calculator.
    If a user asks for a todo list, use the 'createTodoList' tool.
    Otherwise, just reply with text.`,
    messages: [...history.get(), { role: 'user', content: input }],
    text: ({ content, done }) => {
      if (done) {
        history.done((messages: ServerMessage[]) => [
          ...messages,
          { role: 'assistant', content },
        ]);
      }
      return (
        <div className="glass rounded-2xl p-5 shadow-lg">
          <p className="text-slate-700 leading-relaxed">{content}</p>
        </div>
      );
    },
    tools: {
      planTrip: {
        description: 'Plan a trip and show a map, packing list, and budget',
        parameters: z.object({
          location: z.string().describe('The destination of the trip'),
          packingList: z.array(z.string()).describe('A list of 3-5 essential items to pack'),
          budget: z.object({
            initialBudget: z.number().describe('The total budget for the trip'),
            expenses: z.array(z.object({
              item: z.string(),
              cost: z.number(),
            })).describe('List of estimated expenses'),
          }),
        }),
        generate: async ({ location, packingList, budget }) => {
          history.done((messages: ServerMessage[]) => [
            ...messages,
            {
              role: 'assistant',
              content: `Here is a plan for your trip to ${location}`,
            },
          ]);
          return (
            <div className="space-y-4">
              <div className="glass rounded-2xl p-5 shadow-lg">
                <h2 className="text-xl font-bold text-slate-800 mb-1">
                  ✨ Your Trip to {location}
                </h2>
                <p className="text-slate-500">I&apos;ve created an interactive dashboard to help you plan your adventure.</p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <MapWidget location={location} />
                <div className="flex flex-col gap-4">
                  <ChecklistWidget title="Packing List" items={packingList} />
                  <BudgetWidget initialBudget={budget.initialBudget} expenses={budget.expenses} />
                </div>
              </div>
            </div>
          );
        },
      },
      createTodoList: {
        description: 'Create a todo list',
        parameters: z.object({
            title: z.string().describe('Title of the todo list'),
            items: z.array(z.string()).describe('List of todo items'),
        }),
        generate: async ({ title, items }) => {
             history.done((messages: ServerMessage[]) => [
            ...messages,
            {
              role: 'assistant',
              content: `Here is your todo list: ${title}`,
            },
          ]);
          return (
            <div className="space-y-4">
              <div className="glass rounded-2xl p-5 shadow-lg">
                <h2 className="text-xl font-bold text-slate-800 mb-1">
                  ✅ {title}
                </h2>
                <p className="text-slate-500">Here&apos;s your checklist. Click items to mark them complete!</p>
              </div>
              <ChecklistWidget title={title} items={items} />
            </div>
          )
        }
      }
    },
  });

  return {
    id: nanoid(),
    role: 'assistant',
    display: result.value,
  };
}

export const AI = createAI({
  actions: {
    submitUserMessage,
  },
  initialAIState: [] as ServerMessage[],
  initialUIState: [] as ClientMessage[],
});
