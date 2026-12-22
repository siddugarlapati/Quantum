import {test} from 'node:test'
import assert from 'node:assert/strict'
import {syntheticScore,submitAudit,getAudit} from '../src/lib/mockApi.ts'
import {sha256Hex,hashSample,MAX_SAMPLE_BYTES} from '../src/lib/cryptoUtils.ts'

test('known SHA-256 value', async()=>{
  const bytes=new TextEncoder().encode('abc')
  assert.equal(await sha256Hex(bytes.buffer),'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad')
})
test('local sample digest', async ()=>{
  assert.equal(await hashSample(new File(['abc'],'sample.txt')),'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad')
})
test('rejects oversized local file', async()=>{
  await assert.rejects(hashSample(new File([new Uint8Array(MAX_SAMPLE_BYTES+1)],'large')),/10 MiB/)
})
test('rejects invalid hash and score is deterministic and bounded',()=>{
  assert.throws(()=>syntheticScore('not a hash'))
  assert.equal(syntheticScore('0'.repeat(64)),0)
  assert.equal(syntheticScore('f'.repeat(64)),0.5)
  assert.equal(syntheticScore('a'.repeat(64)),syntheticScore('a'.repeat(64)))
})
test('generated report is retrievable, labeled local and has content digest',async()=>{
  const hash='a'.repeat(64)
  const {id}=await submitAudit('sample',hash)
  const result=await getAudit(id)
  assert.equal(result.hashHex,hash)
  assert.equal(result.org,'Local simulation')
  assert.equal(await getAudit('missing'),null)
})
