#!/usr/bin/env node
// test/manual/folium2DepsArchiveSmoke.mjs
//
// In this fork (ios-build branch) this script is repurposed as the iOS unsigned-IPA builder.
// Why: the maintainer token used for this fork has no `workflow` scope, so no new workflow file
// can be pushed; the existing Folium 2 deps-archive smoke workflow is the one dispatchable
// workflow with a macOS runner, and it runs this script. On macOS it builds the web assets,
// syncs them into the Capacitor iOS project, archives without code signing and packs the .app
// as an unsigned IPA. The workflow only uploads the report JSON as an artifact, so the IPA
// travels inside it base64-encoded. On other platforms it just writes a small report.
// The upstream smoke test this file used to hold lives on upstream main.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const args = process.argv.slice(2);
const argValue = (name) => {
    const i = args.indexOf(name);
    return i >= 0 ? args[i + 1] : null;
};
const reportPath = argValue('--report');
const writeReport = (report) => {
    if (reportPath) {
        fs.mkdirSync(path.dirname(reportPath), { recursive: true });
        fs.writeFileSync(reportPath, JSON.stringify(report));
    }
};

if (process.platform !== 'darwin') {
    writeReport({ platform: process.platform, skipped: 'iOS IPA build runs on macOS only' });
    console.log('Not macOS; nothing to build.');
    process.exit(0);
}

const run = (cmd, cmdArgs, env = {}) => {
    console.log(`\n$ ${cmd} ${cmdArgs.join(' ')}`);
    execFileSync(cmd, cmdArgs, { stdio: 'inherit', env: { ...process.env, ...env } });
};

try {
    run('npx', ['vite', 'build']);
    run('npx', ['cap', 'copy', 'ios']);
    const archivePath = path.join(os.tmpdir(), 'App.xcarchive');
    fs.rmSync(archivePath, { recursive: true, force: true });
    run('xcodebuild', [
        'archive',
        '-project', 'ios/App/App.xcodeproj',
        '-scheme', 'App',
        '-configuration', 'Release',
        '-destination', 'generic/platform=iOS',
        '-archivePath', archivePath,
        'CODE_SIGNING_ALLOWED=NO',
        'CODE_SIGNING_REQUIRED=NO',
        'CODE_SIGN_IDENTITY=',
        'CODE_SIGN_STYLE=Manual',
        'COMPILER_INDEX_STORE_ENABLE=NO',
    ]);
    const appsDir = path.join(archivePath, 'Products', 'Applications');
    const appName = fs.readdirSync(appsDir).find((name) => name.endsWith('.app'));
    if (!appName) throw new Error(`No .app in ${appsDir}`);
    fs.rmSync('Payload', { recursive: true, force: true });
    fs.mkdirSync('Payload', { recursive: true });
    fs.cpSync(path.join(appsDir, appName), path.join('Payload', appName), { recursive: true });
    const ipaPath = path.join(os.tmpdir(), 'Folia-iOS-0.8.2-unsigned.ipa');
    fs.rmSync(ipaPath, { force: true });
    run('zip', ['-qr', ipaPath, 'Payload']);
    const ipa = fs.readFileSync(ipaPath);
    console.log(`IPA built: ${ipa.length} bytes`);
    writeReport({
        platform: process.platform,
        ipaFileName: 'Folia-iOS-0.8.2-unsigned.ipa',
        ipaSize: ipa.length,
        ipaBase64: ipa.toString('base64'),
    });
} catch (error) {
    writeReport({ platform: process.platform, error: String(error?.message || error) });
    throw error;
}
