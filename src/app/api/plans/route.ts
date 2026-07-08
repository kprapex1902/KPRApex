import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const getFilePath = () => {
  return path.join(process.cwd(), 'plans.json');
};

const readPlans = () => {
  const file = getFilePath();
  if (!fs.existsSync(file)) {
    const defaults = {
      plans: [
        {
          id: 'basic',
          name: 'Basic Plan',
          price: 25000,
          description: 'Includes standard Frontend Website build and core setup features.'
        },
        {
          id: 'advance',
          name: 'Advanced Plan',
          price: 75000,
          description: 'Includes custom Full-Stack Web Applications, databases, and custom data analysis dashboard integration.'
        },
        {
          id: 'premium',
          name: 'Premium Plan (with Hosting)',
          price: 150000,
          description: 'Includes high-end AI/ML systems, Data Science projects, full database backends, and premium production cloud hosting.'
        }
      ],
      services: [
        { id: 'frontend', name: 'Frontend Websites', price: 15000, hours: 60 },
        { id: 'fullstack', name: 'Full Stack Websites', price: 45000, hours: 120 },
        { id: 'presentations', name: 'Presentations', price: 10000, hours: 30 },
        { id: 'dashboard', name: 'Data Analysis Dashboard', price: 35000, hours: 80 },
        { id: 'aiml', name: 'AI ML Projects', price: 65000, hours: 140 },
        { id: 'datascience', name: 'Data Science Projects', price: 55000, hours: 110 }
      ]
    };
    fs.writeFileSync(file, JSON.stringify(defaults, null, 2));
    return defaults;
  }
  try {
    const data = fs.readFileSync(file, 'utf8');
    return JSON.parse(data);
  } catch (_) {
    return { plans: [], services: [] };
  }
};

const writePlans = (data: any) => {
  const file = getFilePath();
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
};

export async function GET() {
  const data = readPlans();
  return NextResponse.json(data);
}

export async function PUT(req: Request) {
  try {
    const updatedData = await req.json();
    writePlans(updatedData);
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
