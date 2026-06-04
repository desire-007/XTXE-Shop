<script setup>
import { onMounted, ref } from 'vue'
import { getCheckoutInfo, insertAddress } from '@/apis/checkout'
import { submitOrder } from '@/apis/pay'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/CartStore'

const cartStore = useCartStore()

const router = useRouter()

const checkInfo = ref({}) // 订单对象
const curAddress = ref({}) // 地址对象
const toggleFlag = ref(false) // 弹窗显示
const getCheckoutMsg = async () => {
  const res = await getCheckoutInfo()
  checkInfo.value = res.result
  curAddress.value = res.result.userAddresses.find((item) => item.isDefault === 0)
}

onMounted(() => {
  getCheckoutMsg()
})

const activeAddress = ref({})
const switchAddress = (item) => {
  activeAddress.value = item
  // console.log(item)
}
const confirmAddress = () => {
  curAddress.value = activeAddress.value
  toggleFlag.value = false
  activeAddress.value = {}
}

const addFlag = ref(false) // 弹窗显示
const form = ref({
  receiver: '', //收货人姓名
  contact: '', //联系方式
  provinceCode: '', //省份
  cityCode: '', //城市
  countyCode: '', //区县
  address: '', //详细地址
  postalCode: '', //邮政编码
  addressTags: '家里', //地址标签
  isDefault: 1, //是否默认地址
  fullLocation: '', //完整地址
})
const addAddress = async () => {
  const res = await insertAddress(form.value)
  if (res.code === 200) {
    ElMessage({
      message: '添加成功',
      type: 'success',
    })
    addFlag.value = false
    getCheckoutMsg()
  }
}

// 提交订单
const createOrder = async () => {
  // console.log(curAddress.value.id, checkInfo.value.goods)
  const res = await submitOrder({
    deliveryTimeType: 1,
    payType: 1,
    payChannel: 1,
    buyerMessage: '',
    goods: checkInfo.value.goods.map((item) => {
      return {
        skuId: item.skuId,
        count: item.count,
      }
    }),
    addressId: curAddress.value.id,
  })
  const orderId = res.result.id
  router.push({
    path: '/pay',
    query: {
      id: orderId,
    },
  })
  cartStore.updateCart()
}
</script>

<template>
  <div class="xtx-pay-checkout-page">
    <div class="container">
      <div class="wrapper">
        <!-- 收货地址 -->
        <h3 class="box-title">收货地址</h3>
        <div class="box-body">
          <div class="address">
            <div class="text">
              <div class="none" v-if="!curAddress">您需要先添加收货地址才可提交订单。</div>
              <ul v-else>
                <li>
                  <span>收<i />货<i />人：</span>{{ curAddress.receiver }}
                </li>
                <li><span>联系方式：</span>{{ curAddress.contact }}</li>
                <li>
                  <span>收货地址：</span>{{ curAddress.fullLocation }} {{ curAddress.address }}
                </li>
              </ul>
            </div>
            <div class="action">
              <el-button size="large" @click="toggleFlag = true">切换地址</el-button>
              <el-button size="large" @click="addFlag = true">添加地址</el-button>
            </div>
          </div>
        </div>
        <!-- 商品信息 -->
        <h3 class="box-title">商品信息</h3>
        <div class="box-body">
          <table class="goods">
            <thead>
              <tr>
                <th width="520">商品信息</th>
                <th width="170">单价</th>
                <th width="170">数量</th>
                <th width="170">小计</th>
                <th width="170">实付</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="i in checkInfo.goods" :key="i.id">
                <td>
                  <a href="javascript:;" class="info">
                    <img :src="i.picture" alt="" />
                    <div class="right">
                      <p>{{ i.name }}</p>
                      <p>{{ i.attrsText }}</p>
                    </div>
                  </a>
                </td>
                <td>&yen;{{ i.price }}</td>
                <td>{{ i.price }}</td>
                <td>&yen;{{ i.totalPrice }}</td>
                <td>&yen;{{ i.totalPayPrice }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <!-- 配送时间 -->
        <h3 class="box-title">配送时间</h3>
        <div class="box-body">
          <a class="my-btn active" href="javascript:;">不限送货时间：周一至周日</a>
          <a class="my-btn" href="javascript:;">工作日送货：周一至周五</a>
          <a class="my-btn" href="javascript:;">双休日、假日送货：周六至周日</a>
        </div>
        <!-- 支付方式 -->
        <h3 class="box-title">支付方式</h3>
        <div class="box-body">
          <a class="my-btn active" href="javascript:;">在线支付</a>
          <a class="my-btn" href="javascript:;">货到付款</a>
          <span style="color: #999">货到付款需付5元手续费</span>
        </div>
        <!-- 金额明细 -->
        <h3 class="box-title">金额明细</h3>
        <div class="box-body">
          <div class="total">
            <dl>
              <dt>商品件数：</dt>
              <dd>{{ checkInfo.summary?.goodsCount }}件</dd>
            </dl>
            <dl>
              <dt>商品总价：</dt>
              <dd>¥{{ checkInfo.summary?.totalPrice.toFixed(2) }}</dd>
            </dl>
            <dl>
              <dt>运<i></i>费：</dt>
              <dd>¥{{ checkInfo.summary?.postFee.toFixed(2) }}</dd>
            </dl>
            <dl>
              <dt>应付总额：</dt>
              <dd class="price">{{ checkInfo.summary?.totalPayPrice.toFixed(2) }}</dd>
            </dl>
          </div>
        </div>
        <!-- 提交订单 -->
        <div class="submit">
          <el-button type="primary" size="large" @click="createOrder">提交订单</el-button>
        </div>
      </div>
    </div>
  </div>
  <!-- 切换地址 -->
  <el-dialog title="切换收货地址" width="30%" center v-model="toggleFlag">
    <div class="addressWrapper">
      <div
        class="text item"
        @click="switchAddress(item)"
        v-for="item in checkInfo.userAddresses"
        :key="item.id"
        :class="{ active: item.id === activeAddress.id }"
      >
        <ul>
          <li>
            <span>收<i />货<i />人：</span>{{ item.receiver }}
          </li>
          <li><span>联系方式：</span>{{ item.contact }}</li>
          <li><span>收货地址：</span>{{ item.fullLocation + item.address }}</li>
        </ul>
      </div>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="toggleFlag = false">取消</el-button>
        <el-button type="primary" @click="confirmAddress">确定</el-button>
      </span>
    </template>
  </el-dialog>
  <!-- 添加地址 -->
  <el-dialog title="添加地址" width="500" v-model="addFlag">
    <el-form :model="form">
      <el-form-item label="收货人姓名:" label-width="90px">
        <el-input v-model="form.receiver" placeholder="请输入收货人姓名" style="width: 70%" />
      </el-form-item>
      <el-form-item label="联系方式:" label-width="90px">
        <el-input v-model="form.contact" placeholder="请输入联系方式" style="width: 70%" />
      </el-form-item>
      <el-form-item label="省份:" label-width="90px" style="width: 70%">
        <el-select v-model="form.provinceCode" placeholder="请选择省份">
          <el-option label="福建省" value="350000" />
        </el-select>
      </el-form-item>
      <el-form-item label="城市:" label-width="90px" style="width: 70%">
        <el-select v-model="form.cityCode" placeholder="请选择城市">
          <el-option label="福州市" value="350100" />
          <el-option label="厦门市" value="350200" />
        </el-select>
      </el-form-item>
      <!--区县修改后-->
      <el-form-item label="区县:" label-width="90px" style="width: 70%">
        <el-select
          v-show="form.cityCode === '350100'"
          v-model="form.countyCode"
          placeholder="请选择区县"
        >
          <!--福州el-option不变-->
          <el-option label="鼓楼区" value="350102" />
          <el-option label="台江区" value="350103" />
          <el-option label="仓山区" value="350104" />
          <el-option label="马尾区" value="350105" />
          <el-option label="晋安区" value="350111" />
        </el-select>

        <el-select
          v-show="form.cityCode === '350200'"
          v-model="form.countyCode"
          placeholder="请选择区县"
        >
          <!--厦门el-option不变-->
          <el-option label="思明区" value="350203" />
          <el-option label="海沧区" value="350205" />
          <el-option label="湖里区" value="350206" />
          <el-option label="集美区" value="350211" />
        </el-select>

        <el-select
          v-show="form.cityCode === ''"
          v-model="form.countyCode"
          placeholder="请先选择城市"
          disabled
        >
        </el-select>
      </el-form-item>
      <el-form-item label="详细地址:" label-width="90px">
        <el-input v-model="form.address" placeholder="请输入详细地址" style="width: 70%" />
      </el-form-item>
      <el-form-item label="邮政编码:" label-width="90px">
        <el-input v-model="form.postalCode" placeholder="请输入邮政编码" style="width: 70%" />
      </el-form-item>
      <el-form-item label="地址标签:" label-width="90px">
        <el-input v-model="form.addressTags" placeholder="请输入地址标签" style="width: 70%" />
      </el-form-item>
      <el-form-item label="是否默认地址:" label-width="100px">
        <el-radio-group v-model="form.isDefault">
          <el-radio value="1">是</el-radio>
          <el-radio value="0">否</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="完整地址:" label-width="100px">
        <el-input v-model="form.fullLocation" placeholder="请输入完整地址" style="width: 70%" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="addAddress">添加地址</el-button>
        <el-button @click="addFlag = false">取消</el-button>
      </el-form-item>
    </el-form>
  </el-dialog>
</template>

<style scoped lang="scss">
.xtx-pay-checkout-page {
  margin-top: 20px;

  .wrapper {
    background: #fff;
    padding: 0 20px;

    .box-title {
      font-size: 16px;
      font-weight: normal;
      padding-left: 10px;
      line-height: 70px;
      border-bottom: 1px solid #f5f5f5;
    }

    .box-body {
      padding: 20px 0;
    }
  }
}

.address {
  border: 1px solid #f5f5f5;
  display: flex;
  align-items: center;

  .text {
    flex: 1;
    min-height: 90px;
    display: flex;
    align-items: center;

    .none {
      line-height: 90px;
      color: #999;
      text-align: center;
      width: 100%;
    }

    > ul {
      flex: 1;
      padding: 20px;

      li {
        line-height: 30px;

        span {
          color: #999;
          margin-right: 5px;

          > i {
            width: 0.5em;
            display: inline-block;
          }
        }
      }
    }

    > a {
      color: $xtxColor;
      width: 160px;
      text-align: center;
      height: 90px;
      line-height: 90px;
      border-right: 1px solid #f5f5f5;
    }
  }

  .action {
    width: 420px;
    text-align: center;

    .btn {
      width: 140px;
      height: 46px;
      line-height: 44px;
      font-size: 14px;

      &:first-child {
        margin-right: 10px;
      }
    }
  }
}

.goods {
  width: 100%;
  border-collapse: collapse;
  border-spacing: 0;

  .info {
    display: flex;
    text-align: left;

    img {
      width: 70px;
      height: 70px;
      margin-right: 20px;
    }

    .right {
      line-height: 24px;

      p {
        &:last-child {
          color: #999;
        }
      }
    }
  }

  tr {
    th {
      background: #f5f5f5;
      font-weight: normal;
    }

    td,
    th {
      text-align: center;
      padding: 20px;
      border-bottom: 1px solid #f5f5f5;

      &:first-child {
        border-left: 1px solid #f5f5f5;
      }

      &:last-child {
        border-right: 1px solid #f5f5f5;
      }
    }
  }
}

.my-btn {
  width: 228px;
  height: 50px;
  border: 1px solid #e4e4e4;
  text-align: center;
  line-height: 48px;
  margin-right: 25px;
  color: #666666;
  display: inline-block;

  &.active,
  &:hover {
    border-color: $xtxColor;
  }
}

.total {
  dl {
    display: flex;
    justify-content: flex-end;
    line-height: 50px;

    dt {
      i {
        display: inline-block;
        width: 2em;
      }
    }

    dd {
      width: 240px;
      text-align: right;
      padding-right: 70px;

      &.price {
        font-size: 20px;
        color: $priceColor;
      }
    }
  }
}

.submit {
  text-align: right;
  padding: 60px;
  border-top: 1px solid #f5f5f5;
}

.addressWrapper {
  max-height: 500px;
  overflow-y: auto;
}

.text {
  flex: 1;
  min-height: 90px;
  display: flex;
  align-items: center;

  &.item {
    border: 1px solid #f5f5f5;
    margin-bottom: 10px;
    cursor: pointer;

    &.active,
    &:hover {
      border-color: $xtxColor;
      background: lighten($xtxColor, 50%);
    }

    > ul {
      padding: 10px;
      font-size: 14px;
      line-height: 30px;
    }
  }
}
</style>
