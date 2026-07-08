import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const getFilePath = () => {
  return path.join(process.cwd(), 'analytics.json');
};

const readAnalytics = () => {
  const file = getFilePath();
  if (!fs.existsSync(file)) {
    const defaults = { visitors: 1 };
    fs.writeFileSync(file, JSON.stringify(defaults, null, 2));
    return defaults;
  }
  try {
    const data = fs.readFileSync(file, 'utf8');
    return JSON.parse(data);
  } catch (_) {
    return { visitors: 1 };
  }
};

const writeAnalytics = (data: any) => {
  const file = getFilePath();
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
};

export async function GET() {
  const data = readAnalytics();
  return NextResponse.json(data);
}

export async function POST() {
  try {
    const data = readAnalytics();
    data.visitors = (data.visitors || 0) + 1;
    writeAnalytics(data);
    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
