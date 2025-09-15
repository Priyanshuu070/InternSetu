import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Bot, Target, Telescope } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const heroImage = PlaceHolderImages.find(
    (img) => img.id === 'hero-collaboration'
  );

  const features = [
    {
      icon: <Target className="h-8 w-8" />,
      title: 'Simplified Profile Submission',
      description:
        'Quickly create your professional profile with our intuitive and straightforward web form.',
    },
    {
      icon: <Bot className="h-8 w-8" />,
      title: 'AI-Powered Matching',
      description:
        'Our smart engine analyzes your profile to connect you with internships that truly fit your skills and ambitions.',
    },
    {
      icon: <Telescope className="h-8 w-8" />,
      title: 'Skill Gap Analysis',
      description:
        'Receive AI-driven feedback to identify skill gaps and get actionable recommendations for improvement.',
    },
  ];

  return (
    <div className="w-full">
      <section className="relative w-full py-20 md:py-32 lg:py-40 bg-card overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold tracking-tighter">
              Your Bridge to the Perfect Internship
            </h1>
            <p className="max-w-[600px] text-muted-foreground md:text-xl">
              InternSetu uses AI to match your unique skills with top
              internships, helping you discover your potential and bridge the
              gap to your dream career.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button size="lg" asChild className="font-bold">
                <Link href="/profile">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="secondary" asChild className="font-bold">
                <Link href="/dashboard">View Dashboard</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-64 md:h-auto">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover rounded-lg shadow-2xl"
                data-ai-hint={heroImage.imageHint}
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            )}
          </div>
        </div>
      </section>

      <section className="w-full py-20 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
              Key Features
            </div>
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">
              How InternSetu Works for You
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We provide the tools and insights you need to land your ideal
              internship and and accelerate your career growth.
            </p>
          </div>
          <div className="mx-auto grid items-start gap-8 sm:max-w-4xl sm:grid-cols-1 md:gap-12 lg:max-w-5xl lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="transform hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-2xl">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="bg-primary text-primary-foreground p-3 rounded-full">
                    {feature.icon}
                  </div>
                  <CardTitle className="font-headline text-xl">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
