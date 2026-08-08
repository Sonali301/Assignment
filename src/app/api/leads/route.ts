import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// Define the shape of our data
type Lead = {
  name: string;
  email: string;
  company: string;
  role: string;
  createdAt: string;
};

// Use a local JSON file to mock a database
const dbPath = path.join(process.cwd(), 'leads.json');

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, role } = body;

    // Validate input
    if (!name || !email || !company) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const newLead: Lead = {
      name,
      email,
      company,
      role,
      createdAt: new Date().toISOString(),
    };

    // Read existing leads
    let leads: Lead[] = [];
    if (fs.existsSync(dbPath)) {
      const fileData = fs.readFileSync(dbPath, 'utf-8');
      leads = JSON.parse(fileData);
    }

    // Add new lead and save
    leads.push(newLead);
    fs.writeFileSync(dbPath, JSON.stringify(leads, null, 2));

    return NextResponse.json({ success: true, message: 'Lead captured successfully' }, { status: 201 });
  } catch (error) {
    console.error('Error saving lead:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
