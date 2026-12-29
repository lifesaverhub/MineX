MINEX GLOBAL LEARNING PLATFORM — VERSION 2.3\n\nMINEX GLOBAL LEARNING PLATFORM — RELEASE 2.3

New additions:
- Language selector for English, French, Spanish and Swahili.
- Three structured self-paced courses: Bitcoin Foundations; Blockchain and Mining; Digital Wallet Safety.
- Each course has three lessons, examples, a reflection prompt and a three-question final knowledge check.
- A learner must complete all course lessons and score at least 2/3 on the final check to unlock a printable MineX Course Completion Award.
- Completion awards are explicitly non-accredited educational awards. They are not qualifications, licences, academic credits or independently verified credentials.
- Local course progress is saved in the learner's browser. No learner account or cloud sync is provided.
- Three teacher resources: facilitator guide, three-session lesson plan and learner activity workbook.
- Service worker provides basic offline caching after the first successful visit.

Languages:
- Course titles, descriptions, lessons, examples and final quizzes are provided in English, French, Spanish and Swahili.
- The rest of the website, including existing Academy lessons and Knowledge Centre articles, remains primarily English in this release. The language note states this clearly.
- Ask fluent speakers to review translations before formal classroom or institutional use.

Deployment:
1. Back up your existing MineX repository.
2. Upload all files and folders in this package to the root of lifesaverhub/MineX.
3. Keep guides/, downloads/, assets/ and teacher-resources/ folders intact.
4. Commit to main and wait for GitHub Pages.
5. Open https://lifesaverhub.github.io/MineX/ and test on a phone.
6. For offline use, first open the site while online and allow the service worker to cache the core files.

Course awards:
- Awards are generated in the learner's browser and can be printed or saved as PDF.
- Award references are local labels, not server-issued verification codes.
- MineX does not verify learner identity or course activity on a server.
- Do not describe these awards as accredited certificates or professional qualifications.

Privacy:
- Course progress and selected course language are stored locally in the browser.
- No learner accounts, cloud progress storage, tracking scripts or payment system are added.
- The learner name entered for an award is used to generate the print view and is not sent to MineX.

Important:
MineX is an educational project. It does not provide financial advice, store Bitcoin, connect to wallets, send transactions or guarantee mining income.


PATCH NOTES — PDF DISPLAY AND OFFLINE CACHE
- PDF links now open in a new browser tab instead of forcing a download.
- PDF paths explicitly start with ./ and remain inside the MineX GitHub Pages project.
- Service-worker cache version was increased.
- Service-worker installation now continues if one optional resource cannot be cached.

IMPORTANT CURRENT LIMITATION
- The existing language selector translates the structured global courses only.
  The main navigation, Academy, Knowledge Centre, tools, teacher resources and
  standalone guide pages are not yet fully translated. Do not advertise full-site
  multilingual support until those areas have been translated and tested.
- The mining simulator remains an educational demonstration. No real mining,
  customer balances, deposits or withdrawals are connected.


MINEX 3.0 — GITHUB PAGES + MINING PARTNERSHIP READINESS
======================================================

This release keeps MineX as a static GitHub Pages website and adds a transparent Real Mining Partnership Desk. It does NOT activate real Bitcoin mining, customer balances, deposits or withdrawals. No mining company has yet confirmed a partnership or allocated equipment to MineX.

REAL MINING STATUS
------------------
- MineX's browser mining simulator is educational only.
- The Live Network section displays public Bitcoin network information; it is not MineX's mining output.
- The partnership desk states clearly that the operator, equipment, rewards and withdrawals are not connected.
- Gridless is listed as a potential organisation to approach, not as a MineX partner or sponsor.
- Do not add provider API keys, wallet secrets, pool passwords or payout credentials to GitHub Pages files. Public website code can be viewed by everyone.

WHAT IS REQUIRED BEFORE REAL MINING CAN BE ACTIVATED
---------------------------------------------------
1. A signed agreement with a genuine mining operator.
2. Written confirmation of who owns or leases the ASIC equipment and pays electricity/hosting costs.
3. A mining pool account and read-only integration method approved by the operator.
4. Verified payout addresses and a clear revenue-sharing calculation.
5. A secure backend for accounts, balances, audit logs and payout approvals. GitHub Pages alone cannot securely run this.
6. Legal, tax, consumer-protection and financial-services review for every country where a payout service is offered.
7. A small pilot with independently verifiable pool records and actual payouts before public launch.

GITHUB PAGES UPLOAD
-------------------
1. Download and extract this ZIP on your phone or computer.
2. Open the GitHub repository: lifesaverhub/MineX.
3. Upload the CONTENTS of the MineX_2_3 folder to the repository root (the index.html file must be at the root).
4. Allow GitHub to replace the old files, then commit the changes.
5. Open https://lifesaverhub.github.io/MineX/ and refresh. If old files remain visible, clear the browser cache or wait for GitHub Pages to update.
6. Test the PDFs, course lessons, quiz, simulator, calculators, network refresh, guides and mobile navigation.

LANGUAGES
---------
The existing language selector changes the structured global courses (English, French, Spanish and Swahili). It does not yet translate every navigation item, article, calculator, teacher PDF and standalone guide. This is stated honestly; do not advertise full-site translation until every page and downloadable document has been translated and reviewed.

PDFS
----
PDF links open in a new browser tab where supported. If a phone downloads a PDF instead, open it from the Downloads folder using a PDF reader. All six PDFs are included in this release.
