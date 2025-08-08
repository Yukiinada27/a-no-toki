"use client";

import React, { useState } from 'react';

export default function AppPage() {
  const [file, setFile] = useState<File | null>(null);
  const [subjectType, setSubjectType] = useState<'human' | 'insect' | 'fish'>('human');
  const [motion, setMotion] = useState<string>('blink');
  const [status, setStatus] = useState<'idle' | 'uploading' | 'queued' | 'done'>('idle');
  const [downloadUrl, setDownloadUrl] = useState<string>('');

  const handleGenerate = async () => {
    if (!file) return;
    setStatus('uploading');
    // In a real app, you'd upload the file to S3 and call the generate API here
    // For the MVP we simulate a delay and return a dummy URL
    setTimeout(() => {
      setStatus('done');
      setDownloadUrl('/dummy/video.mp4');
    }, 2000);
  };

  const motionOptions = () => {
    switch (subjectType) {
      case 'human':
        return [
          { value: 'blink', label: 'まばたき' },
          { value: 'gaze', label: '視線移動' },
          { value: 'smile', label: '微笑み' },
        ];
      case 'insect':
        return [
          { value: 'antenna', label: '触角' },
          { value: 'leg', label: '脚の踏み替え' },
          { value: 'breath', label: '腹部の呼吸' },
        ];
      case 'fish':
        return [
          { value: 'pectoral', label: '胸びれ' },
          { value: 'tail', label: '尾びれ' },
          { value: 'gill', label: 'エラ開閉' },
        ];
      default:
        return [];
    }
  };

  return (
    <main className="container mx-auto max-w-xl py-12 px-4">
      <h1 className="text-2xl font-semibold mb-6">写真を動かす</h1>
      <div className="mb-4">
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className="w-full border p-2"
        />
      </div>
      <div className="mb-4">
        <label className="block font-medium mb-1">被写体タイプ</label>
        <select
          value={subjectType}
          onChange={(e) => setSubjectType(e.target.value as any)}
          className="w-full border p-2"
        >
          <option value="human">人</option>
          <option value="insect">昆虫</option>
          <option value="fish">魚</option>
        </select>
      </div>
      <div className="mb-4">
        <label className="block font-medium mb-1">モーション</label>
        <select
          value={motion}
          onChange={(e) => setMotion(e.target.value)}
          className="w-full border p-2"
        >
          {motionOptions().map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
      <button
        onClick={handleGenerate}
        disabled={!file || status === 'uploading'}
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded disabled:opacity-50"
      >
        {status === 'uploading' ? '生成中...' : '生成'}
      </button>
      {status === 'done' && (
        <div className="mt-4 p-4 border rounded">
          <p className="mb-2">生成が完了しました！</p>
          <a href={downloadUrl} download className="text-blue-600 underline">
            ダウンロード
          </a>
        </div>
      )}
    </main>
  );
}