"use client"
import {Generator} from '@/components/genarator';
import StrokeText from '@/components/StrokeText';
export default function CreatePage() {
  return (
    <main className="flex h-screen flex-col items-center justify-center w-screen">
        <StrokeText
            text="Core - Custom"
            strokeColor="#eab308"
            strokeStyle="solid"
            strokeWidth={1.4}
            dashLength={10}
            drawDuration={1.6}
            fillDelay={0.2}
            stagger={0.05}
            ease="power2.out"
            trigger="mount"
            fillMode="wipe"
            wipeFrom="left"
            fontSize={51.2}
            fontWeight={320}
            letterSpacing={-4}
            marching={false}
            hoverRedraw
            shadow={true}
            shadowColor="#f97316"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            reverse={false}
            />
      <Generator />
    </main>
  );
}
