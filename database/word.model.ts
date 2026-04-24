import {Document, model, models, Schema} from 'mongoose'

export interface IWord extends Document {
  word: string;
  definitions: string[];
  createdAt: Date
}

const WordSchema = new Schema<IWord>({
    word: {
      type: String,
      required: [true, 'Word is required!'],
      trim: true,
      maxLength: [255, 'Word cannot exceed 255 characters!'],
      unique: true
    },
    definitions: {
      type: [String],
      required: [true, 'Definitions are required!'],
      validate: {
        validator: (v: string[]) => v.length > 0,
        message: 'At least one definition is required!'
      }
    }
  },
  {
    timestamps: true
  }
)

function normalizeDate(dateString: string): string {
  const date = new Date(dateString)
  if (isNaN(date.getTime())) {
    throw new Error('Invalid date format!')
  }
  return date.toISOString().split('T')[0]
}

function normalizeTime(timeString: string): string {
  const timeRegex = /^(\d{1,2}):(\d{2})(\s*(AM|PM))?$/i
  const match = timeString.trim().match(timeRegex)

  if (!match) {
    throw new Error('Invalid time format! Use HH:MM or HH:MM AM/PM')
  }

  let hours = parseInt(match[1])
  const minutes = match[2]
  const period = match[4]?.toUpperCase()

  if (period) {
    if (period === 'PM' && hours !== 12) hours += 12
    if (period === 'AM' && hours === 12) hours = 0
  }

  if (hours < 0 || hours > 23 || parseInt(minutes) < 0 || parseInt(minutes) > 59) {
    throw new Error('Invalid time values!')
  }

  return `${hours.toString().padStart(2, '0')}:${minutes}`
}

WordSchema.index({word: 1})

const Word = models.Word || model<IWord>('Word', WordSchema)

export default Word

