<script setup>
import { getSubCategory, getGoods } from '@/apis/category'
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import GoodsItem from '@/views/Home/components/GoodsItem.vue'

// 获取子分类数据
const subCategoryNav = ref({})
const route = useRoute()
const getSubCategoryNav = async () => {
  const res = await getSubCategory(route.params.id)
  subCategoryNav.value = res.result
}

// 获取商品列表
const goodsList = ref([])
const goodsData = ref({
  categoryId: route.params.id,
  page: 1,
  pageSize: 20,
  sortField: 'publishTime',
})

const getGoodsList = async () => {
  const res = await getGoods(goodsData.value)
  goodsList.value = res.result.items
}

onMounted(() => {
  getSubCategoryNav()
  getGoodsList()
})

const tabChange = () => {
  goodsData.value.page = 1
  goodsList.value = []
  getGoodsList()
}

// 实现上拉加载更多-无限加载
const disabled = ref(false)
const loadMore = async () => {
  if (disabled.value) return

  disabled.value = true
  goodsData.value.page++
  const res = await getGoods(goodsData.value)

  goodsList.value.push(...res.result.items)

  // 没有更多数据了
  if (res.result.items.length === 0) {
    disabled.value = true
  } else {
    disabled.value = false
  }
}
</script>

<template>
  <div class="container">
    <!-- 面包屑 -->
    <div class="bread-container">
      <el-breadcrumb separator=">">
        <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: `/category/${subCategoryNav.parentId}` }">{{
          subCategoryNav.parentName
        }}</el-breadcrumb-item>
        <el-breadcrumb-item>{{ subCategoryNav.name }}</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div class="sub-container">
      <el-tabs v-model="goodsData.sortField" @tab-change="tabChange">
        <el-tab-pane label="最新商品" name="publishTime"></el-tab-pane>
        <el-tab-pane label="最高人气" name="orderNum"></el-tab-pane>
        <el-tab-pane label="评论最多" name="evaluateNum"></el-tab-pane>
      </el-tabs>
      <el-scrollbar height="calc(100vh - 260px)" @end-reached="loadMore">
        <div class="body">
          <GoodsItem v-for="good in goodsList" :goods="good" :key="good.id" />
        </div>
      </el-scrollbar>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.bread-container {
  padding: 25px 0;
  color: #666;
}

.sub-container {
  padding: 20px 10px;
  background-color: #fff;

  .body {
    display: flex;
    flex-wrap: wrap;
    padding: 0 10px;
  }

  .goods-item {
    display: block;
    width: 220px;
    margin-right: 20px;
    padding: 20px 30px;
    text-align: center;

    img {
      width: 160px;
      height: 160px;
    }

    p {
      padding-top: 10px;
    }

    .name {
      font-size: 16px;
    }

    .desc {
      color: #999;
      height: 29px;
    }

    .price {
      color: $priceColor;
      font-size: 20px;
    }
  }

  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: center;
  }
}
</style>
