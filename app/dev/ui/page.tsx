"use client";

import React from "react";
import { Button } from "@/components/ui";
import { SwitchController } from "@/components/ui/Form";

export default function Page() {
  const [enabled, setEnabled] = React.useState(false);

  return (
    <div className="p-10 bg-white min-h-screen">
      <h2 className="mb-6 text-2xl font-semibold">Components</h2>
      <div className="flex gap-1 flex-wrap items-center">
        <SwitchController value={enabled} onValueChange={setEnabled} />
      </div>
      <h2 className="mb-1 text-xl font-semibold">Buttons</h2>
      <div className="flex gap-1 flex-wrap items-center">
        <div className="w-full">Button with icon</div>
        <Button
          size="sm"
          label="Button"
          leadingIcon="chevron-left"
          trailingIcon="chevron-right"
        />
        <Button size="sm" label="Button" tone="secondary" leadingIcon="check" />
        <Button size="sm" label="Button" tone="success" leadingIcon="check" />
        <Button size="sm" label="Button" tone="danger" leadingIcon="check" />
        <Button size="sm" label="Button" tone="info" leadingIcon="check" />

        <div className="w-full">Small</div>
        <Button size="sm" label="Button" leadingIcon="check" />
        <Button size="sm" label="Button" tone="secondary" />
        <Button size="sm" label="Button" tone="success" />
        <Button size="sm" label="Button" tone="danger" />
        <Button size="sm" label="Button" tone="info" />

        <div className="w-full">Medium</div>

        <Button size="md" label="Button" leadingIcon="check" />
        <Button size="md" label="Button" tone="secondary" />
        <Button size="md" label="Button" tone="success" />
        <Button size="md" label="Button" tone="danger" />
        <Button size="md" label="Button" tone="info" />

        <div className="w-full">Large</div>

        <Button size="lg" label="Button" leadingIcon="check" />
        <Button size="lg" label="Button" tone="secondary" />
        <Button size="lg" label="Button" tone="success" />
        <Button size="lg" label="Button" tone="danger" />
        <Button size="lg" label="Button" tone="info" />

        <div className="w-full">Rounded</div>

        <Button size="sm" label="Button" shape="rounded" leadingIcon="check" />
        <Button size="md" label="Button" shape="rounded" />
        <Button size="lg" label="Button" shape="rounded" />

        <div className="w-full">Disabled</div>

        {/* disabled */}
        <Button size="sm" label="Button" disabled leadingIcon="check" />
        <Button size="md" label="Button" disabled />
        <Button size="lg" label="Button" disabled />
      </div>
      {/* <Stepper steps={steps} activeIndex={0} /> */}
    </div>
  );
}
