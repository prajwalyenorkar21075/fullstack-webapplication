<script>
   "use strict";
    var x = 10;
    let y = 20;
    const z = 30;
    function f1(){
      window.a = 40;
      document.write("function-1 x=" + x + " y="+ y + " z=" + z + " a=" + a + "<br>");
    }
    function f2(){
      document.write("function-2 x=" + x + " y="+ y + " z=" + z + " a=" + a);
    }
    f1();
    f2();
</script>

