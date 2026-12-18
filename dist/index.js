import { App } from "@slack/bolt";
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";
config();
const receiver = new VercelReceiver();
const app = new App({
    token: process.env.SLACK_BOT_TOKEN,
    signingSecret: process.env.SLACK_SIGNING_SECRET,
    receiver, deferInitialization: true,
});
//welcome message when a user joins the channel
app.event('member_joined_channel', async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
        await say(`greeting ${event.user}!`);
    }
});
//goodbye message when a user leaves the channel
app.event('member_left_channel', async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
        await say(`goodbye ${event.user}!`);
    }
});
//a reference
app.message('hii', async ({ message, say }) => {
    if (message.subtype === undefined ||
        message.subtype === "bot_message" ||
        message.subtype === "file_share" ||
        message.subtype === "thread_broadcast") {
        await say(`Hey there <@${message.user}>!`);
    }
});
app.event('member_joined_channel', async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
        await say(`<@${event.user}>`);
    }
});
export default { fetch: receiver.fetch };
//# sourceMappingURL=index.js.map