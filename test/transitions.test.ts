import test from "node:test";
import assert from "node:assert/strict";
import { canTransition, transition } from "../src/domain/transitions.js";
test("allows the first normal transition", () => { assert.equal(canTransition("RECEIVED", "CONTEXT_READY"), true); assert.equal(transition("RECEIVED", "CONTEXT_READY"), "CONTEXT_READY"); });
test("rejects skipping required approval", () => { assert.equal(canTransition("BUILD_PLAN_READY", "TEST_PLAN_READY"), false); assert.throws(() => transition("BUILD_PLAN_READY", "TEST_PLAN_READY"), /Illegal workflow transition/); });
test("complete is terminal", () => { assert.equal(canTransition("COMPLETE", "RECEIVED"), false); });