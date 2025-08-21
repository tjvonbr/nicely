import { NextRequest, NextResponse } from 'next/server';
import { Server as SocketIOServer } from 'socket.io';
import { containsSwearWords, getWarningMessage } from '../../../utils/swearFilter';

// In-memory storage for demo purposes
const users: string[] = [];
const messages: Array<{
  id: string;
  message: string;
  sender: string;
  timestamp: Date;
  type: string;
}> = [];

export async function GET(req: NextRequest) {
  return NextResponse.json({ 
    message: 'Chat API endpoint',
    users: users.length,
    messages: messages.length 
  });
}

export async function POST(req: NextRequest) {
  try {
    const { message, sender } = await req.json();
    
    // Check for swear words
    if (containsSwearWords(message)) {
      return NextResponse.json({
        success: false,
        warning: getWarningMessage(),
        message: 'Message blocked due to inappropriate language'
      });
    }
    
    // Add message to storage
    const newMessage = {
      id: Date.now().toString(),
      message,
      sender,
      timestamp: new Date(),
      type: 'user'
    };
    
    messages.push(newMessage);
    
    return NextResponse.json({
      success: true,
      message: newMessage
    });
    
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Invalid request' },
      { status: 400 }
    );
  }
} 