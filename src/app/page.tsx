"use client"
import StrokeText from '@/components/StrokeText';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
export default function Home() {
  const router = useRouter();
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
            fontSize={128}
            fontWeight={800}
            letterSpacing={-4}
            marching={false}
            hoverRedraw
            shadow={true}
            shadowColor="#f97316"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            reverse={false}
            />
          <img src="/prusa.png" alt="prusa" className="w-100 h-100 p-5" />
        <div className="flex flex-row items-center justify-center gap-2">
          <Button onClick={() => router.push('/create')} variant="default">
            Get Started
          </Button>
          <Button variant="outline">Buy me a Coffee</Button>

        </div>
    </main>
  );
}

  