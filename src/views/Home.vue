<template>
  <div class="home">
    <el-container height="100%">
      <el-aside width="100px">
        <SideBar></SideBar>
      </el-aside>
      <el-main>
        <router-view></router-view>
      </el-main>
    </el-container>
  </div>
</template>

<script>
import SideBar from "@/components/SideBar.vue";
export default {
  name: "Home",
  components: {
    SideBar,
  },
};
</script>

<style lang="scss" scoped>
.home {
  width: 90vw;
  height: 90vh;
  background-color: rgb(39, 42, 55);
  border-radius: 15px;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
}
</style>