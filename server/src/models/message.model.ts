import { Schema, model } from "mongoose";

const messageSchema = new Schema(
  {
    role: {
      type: String,
      enum: ["user", "assistant", "system"],
      required: true,
    },
    parts: {
      type: [Schema.Types.Mixed],
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Message = model("Message", messageSchema);

export default Message;
