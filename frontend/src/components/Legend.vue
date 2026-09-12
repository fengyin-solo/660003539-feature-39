<template>
  <div class="mx-4 mt-4 bg-slate-800 rounded-lg border border-slate-700">
    <button @click="open = !open" class="w-full flex items-center justify-between px-4 py-2 text-sm font-bold text-slate-400 hover:text-slate-200 transition-colors">
      <span>图例</span>
      <span class="text-xs font-normal text-slate-500">{{ open ? '收起 ▴' : '展开 ▾' }}</span>
    </button>
    <div v-if="open" class="px-4 pb-3 flex flex-wrap gap-x-10 gap-y-3 text-xs">
      <div>
        <div class="text-slate-500 mb-1.5">复杂度等级</div>
        <div class="flex flex-wrap gap-3">
          <span v-for="l in COMPLEXITY_LEVELS" :key="l.label" class="flex items-center gap-1.5">
            <span :class="['w-2.5 h-2.5 rounded-full', l.dotClass]"></span>
            <span :class="['font-bold', l.textClass]">{{ l.label }}</span>
            <span class="text-slate-500">{{ l.range }}</span>
          </span>
        </div>
      </div>
      <div>
        <div class="text-slate-500 mb-1.5">执行计划节点</div>
        <div class="flex flex-wrap gap-3">
          <span v-for="op in PLAN_OP_STYLES" :key="op.label" class="flex items-center gap-1.5">
            <span class="w-2.5 h-2.5 rounded-full" :style="`background:${op.color}`"></span>
            <span class="font-mono font-bold" :style="`color:${op.color}`">{{ op.label }}</span>
          </span>
          <span class="flex items-center gap-1.5">
            <span class="font-mono font-bold" :style="`color:${INDEX_COLOR}`">[idx]</span>
            <span class="text-slate-400">使用索引</span>
          </span>
        </div>
      </div>
      <div>
        <div class="text-slate-500 mb-1.5">Schema 标记</div>
        <div class="flex flex-wrap gap-3">
          <span class="flex items-center gap-1.5"><span class="text-yellow-400">🔑</span><span class="text-slate-400">主键</span></span>
          <span class="flex items-center gap-1.5"><span class="text-blue-400">🔗</span><span class="text-slate-400">外键</span></span>
        </div>
      </div>
      <div>
        <div class="text-slate-500 mb-1.5">ER 关系图</div>
        <div class="flex flex-wrap gap-3">
          <span class="flex items-center gap-1.5">
            <span class="inline-block w-4 h-3 rounded-sm border-2" style="border-color:#3b82f6;background:#1e293b"></span>
            <span class="text-slate-400">表</span>
          </span>
          <span class="flex items-center gap-1.5">
            <span class="inline-block w-5 border-t-2 border-dashed" style="border-color:#f97316"></span>
            <span class="text-slate-400">JOIN 关联</span>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { COMPLEXITY_LEVELS, PLAN_OP_STYLES, INDEX_COLOR } from '../legend'

// 默认展开，帮助首次使用者理解颜色含义
const open = ref(true)
</script>
