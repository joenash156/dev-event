import { Event } from "@/database/event.model";
import { dbConnect } from "@/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";

// async function to create event
export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    
    const formData = await req.formData();

    let event;

    try {
      event = Object.fromEntries(formData.entries());

    } catch (err: unknown) {
        return NextResponse.json({
            success: false,
            error: 'Invalid form data',
            details: err instanceof Error ? err.message : 'Unknown error',
        }, 
        {
            status: 400
        }
      );
    }

    // image
    const file = formData.get('image') as File | null;
    if(!file) {
        return NextResponse.json({
            error: 'Image file is required',
            success: false
        },
        {
            status: 400
        }
      );
    }

    // convert File to buffer and upload to cloudinary
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    
    const imageUploadResult = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { 
          resource_type: 'auto',
          folder: 'dev_events',
        },  
        (error: unknown, result: unknown) => {
          if (error) {
            reject(error);
          } else {
            resolve(result);
          }
        }
      );
      
      uploadStream.end(buffer);
    });

    event.image = (imageUploadResult as { secure_url: string }).secure_url;

    // create event
    const createdEvent = await Event.create(event);
    return NextResponse.json({
        success: true,
        message: 'Event created successfully',
        event: createdEvent,
      },
      {
        status: 201
      }
    );
    
  } catch (err: unknown) {
      console.error('Error creating event:', err);
      return NextResponse.json({
          success: false,
          error: 'An error occurred while creating the event',
          details: err instanceof Error ? err.message : 'Unknown error',
        }, 
        { 
          status: 500 
        }
      );
  }
}

// async function to get all events
export async function GET() {
  try {
    await dbConnect();

    const events = await Event.find().sort({ createdAt: -1 });

    return NextResponse.json({
        success: true,
        message: 'Events fetched successfully',
        counts: events.length,
        events
      },
      {
        status: 200
      }
    );
   

 } catch(err: unknown) {
      console.error('Error fetching events:', err);
      return NextResponse.json({
          success: false,
          error: 'An error occurred while fetching the events',
          details: err instanceof Error ? err.message : 'Unknown error',
        }, 
        { 
          status: 500 
        }
      );
  }
}
