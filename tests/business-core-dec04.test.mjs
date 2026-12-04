import assert from 'node:assert/strict';
import {classifyAction as f} from '../packages/core/qualified-action.mjs';
assert.equal(f('view').qualified,false);assert.equal(f('buy').provesSale,false);assert.equal(f('message').qualified,true);