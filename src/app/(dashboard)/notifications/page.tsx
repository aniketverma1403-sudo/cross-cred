
"use client";

import { useState } from "react";

import {
  Bell,
  FileText,
  ShieldCheck,
  UserRound,
  CheckCheck,
} from "lucide-react";

import { PageTitle } from "@/components/ui/dashboard/page-title";
import { notifications as initialNotifications } from "@/lib/dashboard-data";

const icons = {
  Profile: UserRound,
  Documents: FileText,
  Verification: ShieldCheck,
};

export default function NotificationsPage() {
  const [items, setItems] = useState(
    initialNotifications.map((item, index) => ({
      ...item,
      id: index + 1,
      read: false,
    }))
  );

  const unread = items.filter((item) => !item.read).length;

  function markAllRead() {
    setItems((previous) =>
      previous.map((item) => ({
        ...item,
        read: true,
      }))
    );
  }

  return (
    <div className="space-y-8">

      <PageTitle
        eyebrow="ACTIVITY CENTER"
        title="Notifications"
        description="Stay informed about your financial profile and verification activity."
      >
        <button
          onClick={markAllRead}
          className="inline-flex items-center gap-2 rounded-lg border border-brand-border bg-white px-4 py-2.5 text-sm font-medium text-brand-navy hover:bg-brand-background"
        >
          <CheckCheck size={17} />
          Mark all as read
        </button>
      </PageTitle>

      <div className="rounded-xl border border-brand-border bg-white p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-teal-light text-brand-teal">
            <Bell size={23} />
          </div>

          <div>
            <p className="font-semibold text-brand-navy">
              Your notifications
            </p>

            <p className="mt-1 text-xs text-brand-slate">
              {unread} unread notifications
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {items.map((item) => {
          const Icon =
            icons[item.type as keyof typeof icons] || Bell;

          return (
            <div
              key={item.id}
              className={`flex gap-4 rounded-xl border p-5 transition-colors ${
                item.read
                  ? "border-brand-border bg-white"
                  : "border-brand-teal/20 bg-brand-teal-light/40"
              }`}
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-teal">
                <Icon size={20} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-sm font-semibold text-brand-navy">
                    {item.title}
                  </h3>

                  <span className="text-xs text-brand-slate">
                    {item.time}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-6 text-brand-slate">
                  {item.description}
                </p>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs font-medium text-brand-teal">
                    {item.type}
                  </span>

                  {!item.read && (
                    <button
                      onClick={() =>
                        setItems((previous) =>
                          previous.map((notification) =>
                            notification.id === item.id
                              ? { ...notification, read: true }
                              : notification
                          )
                        )
                      }
                      className="text-xs font-medium text-brand-teal hover:underline"
                    >
                      Mark as read
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {items.length === 0 && (
          <div className="rounded-xl border border-brand-border bg-white p-10 text-center">
            <Bell className="mx-auto text-brand-teal" size={30} />
            <p className="mt-3 font-semibold text-brand-navy">
              You're all caught up!
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
