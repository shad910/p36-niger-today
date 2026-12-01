const mongoose = require("mongoose");
const { toJSON, paginate } = require("./plugins");

const subscriptionSchema = mongoose.Schema(
  {
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
      index: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
    periodStart: {
      type: Date,
      required: true,
    },
    periodEnd: {
      type: Date,
      required: true,
      index: true,
    },
    durationMonths: {
      type: Number,
      required: true,
      enum: [3, 6, 12],
    },
    type: {
      type: String,
      required: true,
      enum: ["initial", "renewal"],
      default: "initial",
    },
    startedFrom: {
      type: String,
      required: true,
      enum: ["expiry", "payment"],
      default: "expiry",
    },
    paymentDate: {
      type: Date,
      required: false,
    },
    status: {
      type: String,
      enum: ["active", "expiring", "expired"],
      default: "active",
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

subscriptionSchema.virtual("daysRemaining").get(function () {
  if (!this.periodEnd) return 0;
  const now = new Date();
  const diffTime = new Date(this.periodEnd).getTime() - now.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
});

subscriptionSchema.plugin(toJSON);
subscriptionSchema.plugin(paginate);

const Subscription = mongoose.model("Subscription", subscriptionSchema);

module.exports = Subscription;
