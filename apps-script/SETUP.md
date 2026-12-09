# Connect the PaperScan Hub orders app (one time, about 10 minutes)

The orders app at **paperscannhub.com/admin** keeps every booking in a Google Sheet in your
Workspace account. It's free. These steps create that sheet and its connection.
A computer is easiest. On a phone, use Chrome with **Desktop site** turned on.

## 1. Create the sheet
1. Signed in with your **@paperscannhub.com** account, open **sheets.new**.
2. Name it **PaperScan Hub Orders** (top left).

## 2. Add the script
1. In the sheet: **Extensions → Apps Script**.
2. Delete everything in the editor.
3. Open https://raw.githubusercontent.com/royjades43-a11y/Great-King-Fred/main/apps-script/Code.gs,
   select all, copy, and paste it into the editor.
4. Near the top, change `'CHANGE-ME'` to your own passcode, for example `'Blue-River-2026'`.
   Keep the quote marks. Don't share this passcode.
5. Click **Save** (the disk icon).

## 3. Create the Orders tab
1. In the toolbar's function menu, choose **setup**, then click **Run**.
2. Google asks for permission: **Review permissions → your account → Allow**.
   (If you see "Google hasn't verified this app", click **Advanced → Go to … (unsafe)**. It's your own script.)
3. Back in the sheet, a new **Orders** tab appears with column headings.

## 4. Publish the connection
1. In Apps Script: **Deploy → New deployment**.
2. Click the gear next to "Select type" and choose **Web app**.
3. Execute as: **Me**. Who has access: **Anyone**.
4. Click **Deploy** and copy the **Web app URL** (it ends in `/exec`).
5. Send that URL to Claude, who puts it in `config.js`. From then on, every booking is saved to the sheet.

## 5. Open the app
1. On your phone, open **paperscannhub.com/admin**.
2. Enter your passcode.
3. In Chrome: **⋮ → Add to Home screen** (or **Install app**). It opens like a normal app.

## Changing the script later
Edit the code, then **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**.
The URL stays the same.
