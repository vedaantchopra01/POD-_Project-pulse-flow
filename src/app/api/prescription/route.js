import { NextResponse } from 'next/server';
import { createRequire } from 'module';
import { createWorker, PSM } from 'tesseract.js';
import { extractMedicinesFromText } from '@/lib/prescriptionReader';

export const runtime = 'nodejs';
const require = createRequire(import.meta.url);
const englishData = require('@tesseract.js-data/eng');

function withTimeout(promise, ms) {
    return Promise.race([
        promise,
        new Promise((_, reject) => setTimeout(() => reject(new Error('OCR_TIMEOUT')), ms)),
    ]);
}

export async function POST(request) {
    let worker;
    try {
        const formData = await request.formData();
        const file = formData.get('prescription');

        if (!file || typeof file.arrayBuffer !== 'function') {
            return NextResponse.json({ success: false, error: 'Please upload a prescription image.' }, { status: 400 });
        }

        if (file.type === 'application/pdf') {
            return NextResponse.json({
                success: false,
                error: 'PDF reading is not supported in this demo. Please upload a clear photo or image of the prescription.',
            }, { status: 400 });
        }

        if (file.size > 4 * 1024 * 1024) {
            return NextResponse.json({
                success: false,
                error: 'Image is too large. Please upload a closer cropped photo of the prescription.',
            }, { status: 400 });
        }

        const bytes = Buffer.from(await file.arrayBuffer());
        worker = await createWorker('eng', 1, {
            logger: () => {},
            langPath: englishData.langPath,
        });
        await worker.setParameters({
            tessedit_pageseg_mode: PSM.SPARSE_TEXT,
            preserve_interword_spaces: '1',
        });
        const result = await withTimeout(worker.recognize(bytes), 20000);
        await worker.terminate();
        worker = null;

        const text = result?.data?.text || '';
        const medicines = extractMedicinesFromText(text);

        return NextResponse.json({
            success: true,
            text,
            medicines,
            confidence: result?.data?.confidence || 0,
        });
    } catch (error) {
        if (worker) {
            await worker.terminate().catch(() => {});
        }
        console.error(error);
        return NextResponse.json({
            success: false,
            error: error.message === 'OCR_TIMEOUT'
                ? 'Reading took too long. Please upload a clearer, closer photo.'
                : 'Could not read this prescription. Please upload a clearer image.',
        }, { status: 500 });
    }
}
