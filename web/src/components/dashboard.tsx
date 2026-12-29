"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { completeTask, getTasks, type Task } from "@/lib/preview-api";
import { Button } from "./button";

function TaskRow({ task, done, onDone }: { task: Task; done: boolean; onDone: (id: string) => void }) {
  const complete = useMutation({ mutationFn: completeTask, onSuccess: onDone });
  return (
    <li className="flex flex-wrap items-center gap-4 py-4 sm:flex-nowrap">
      <div className="min-w-0 basis-full sm:flex-1 sm:basis-auto">
        <h3 className="font-semibold">{task.title}</h3>
        <p className="text-sm text-muted">{task.detail} {task.points} points</p>
      </div>
      <Button
        variant="secondary"
        className="text-sm"
        disabled={done || complete.isPending}
        onClick={() => complete.mutate(task.id)}
        aria-label={`${done ? "Done" : "Mark done"}: ${task.title}`}
      >
        {done ? "Done" : complete.isPending ? "Saving…" : "Mark done"}
      </Button>
    </li>
  );
}

export function Dashboard() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [doneIds, setDoneIds] = useState<string[]>([]);
  const { data: tasks = [], isPending } = useQuery({ queryKey: ["tasks"], queryFn: getTasks });
  const points = tasks.reduce((sum, task) => sum + (doneIds.includes(task.id) ? task.points : 0), 0);
  const progress = tasks.length ? (doneIds.length / tasks.length) * 100 : 0;

  useEffect(() => headingRef.current?.focus(), []);

  return (
    <section className="pt-6 pb-20">
      <h1 ref={headingRef} tabIndex={-1} className="text-3xl font-bold tracking-tight">Your tasks</h1>
      <div className="mt-6 grid items-start gap-5 md:grid-cols-[1.6fr_1fr]">
        <div className="order-last rounded-2xl border border-line bg-panel p-6 md:order-first">
          <h2 className="text-xl font-bold">Available tasks</h2>
          <p className="mt-1 text-muted">Complete a task to add its points.</p>
          {isPending ? (
            <p className="py-6 text-muted">Loading tasks…</p>
          ) : (
            <ul className="mt-2 divide-y divide-line">
              {tasks.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  done={doneIds.includes(task.id)}
                  onDone={(id) => setDoneIds((ids) => (ids.includes(id) ? ids : [...ids, id]))}
                />
              ))}
            </ul>
          )}
        </div>
        <div className="grid gap-5">
          <div className="rounded-2xl bg-brand-dark p-6 text-white">
            <h2 className="text-xl font-bold">Points</h2>
            <p className="mt-2 text-5xl font-bold tabular-nums">{points}</p>
            <p role="status" className="mt-1 text-white/80">{doneIds.length} of {tasks.length} tasks done</p>
            <div aria-hidden className="mt-4 h-2 overflow-hidden rounded-full bg-white/20">
              <div className="h-full bg-gold transition-[width] motion-reduce:transition-none" style={{ width: `${progress}%` }} />
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-panel p-6">
            <h2 className="text-xl font-bold">Withdraw</h2>
            <p className="mt-1 text-muted">Withdrawals are not open. Points have no cash value.</p>
            <Button disabled className="mt-5 w-full">Withdrawals not open yet</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
